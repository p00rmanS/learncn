import { useCallback, useEffect, useMemo, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { TRACE_CHARS } from '../data/traceChars';
import { findTraceLink } from '../lib/traceLinks';
import { href } from '../lib/router';
import AudioButton from '../components/AudioButton';
import Icon from '../components/Icon';

type Pt = { x: number; y: number };
type Result = { covered: number; onLines: number };

const GLYPH_FONT = (size: number) => `500 ${size * 0.8}px "Noto Serif SC", "Songti SC", STSong, serif`;

/** Ink style for the learner's strokes. Width scales with the pad, so it looks the same on any screen. */
function inkStyle(ctx: CanvasRenderingContext2D, s: number, canvas: HTMLCanvasElement) {
  ctx.strokeStyle = getComputedStyle(canvas).color;
  ctx.lineWidth = s * 0.05;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
}

/**
 * Paint one stroke. With fromIndex, only the newest segments are painted, so a
 * pen or finger move does not redraw the whole pad.
 */
function paintStroke(ctx: CanvasRenderingContext2D, stroke: Pt[], s: number, fromIndex = 0) {
  if (stroke.length === 0) return;
  const start = Math.max(0, fromIndex - 1);
  ctx.beginPath();
  ctx.moveTo(stroke[start].x * s, stroke[start].y * s);
  for (let i = start + 1; i < stroke.length; i++) ctx.lineTo(stroke[i].x * s, stroke[i].y * s);
  if (stroke.length === 1) ctx.lineTo(stroke[0].x * s + 0.01, stroke[0].y * s);
  ctx.stroke();
}

/** Some browsers refuse capture for a pointer they did not start; drawing still works without it. */
function capturePointer(el: HTMLCanvasElement, id: number) {
  try {
    el.setPointerCapture(id);
  } catch {
    /* no capture: the stroke still continues while the pointer stays on the pad */
  }
}

export default function Trace() {
  const [index, setIndex] = useState(0);
  const [showGuide, setShowGuide] = useState(true);
  const [result, setResult] = useState<Result | null>(null);
  const char = TRACE_CHARS[index];
  const link = useMemo(() => findTraceLink(char.hanzi), [char.hanzi]);

  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  // Strokes are stored as fractions of the pad, so they survive a resize.
  const strokes = useRef<Pt[][]>([]);
  // Only one pointer draws at a time, so a second finger or a palm cannot start a line.
  const activeId = useRef<number | null>(null);

  const size = useCallback(() => {
    const c = canvasRef.current;
    return c ? c.getBoundingClientRect().width : 0;
  }, []);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const s = size();
    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.round(s * dpr);
    canvas.height = Math.round(s * dpr);
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, s, s);

    // Faint guide and the square edges of a practice box.
    ctx.strokeStyle = 'rgba(128,128,128,0.35)';
    ctx.setLineDash([6, 6]);
    ctx.lineWidth = 1;
    ctx.strokeRect(0.5, 0.5, s - 1, s - 1);
    ctx.beginPath();
    ctx.moveTo(s / 2, 0); ctx.lineTo(s / 2, s);
    ctx.moveTo(0, s / 2); ctx.lineTo(s, s / 2);
    ctx.stroke();
    ctx.setLineDash([]);

    if (showGuide) {
      ctx.font = GLYPH_FONT(s);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = 'rgba(128,128,128,0.22)';
      ctx.fillText(char.hanzi, s / 2, s / 2 + s * 0.02);
    }

    inkStyle(ctx, s, canvas);
    for (const stroke of strokes.current) paintStroke(ctx, stroke, s);
  }, [char.hanzi, showGuide, size]);

  useEffect(() => {
    draw();
    const onResize = () => draw();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [draw]);

  const toPoint = (x: number, y: number, rect: DOMRect): Pt => ({
    x: (x - rect.left) / rect.width,
    y: (y - rect.top) / rect.height,
  });

  const onDown = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    if (activeId.current !== null) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    const canvas = e.currentTarget;
    const rect = canvas.getBoundingClientRect();
    activeId.current = e.pointerId;
    capturePointer(canvas, e.pointerId);
    strokes.current.push([toPoint(e.clientX, e.clientY, rect)]);
    setResult(null);
    draw();
  };

  const onMove = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    if (activeId.current !== e.pointerId) return;
    const stroke = strokes.current[strokes.current.length - 1];
    if (!stroke) return;
    const canvas = e.currentTarget;
    const rect = canvas.getBoundingClientRect();
    // Pen and fast finger moves arrive in batches; keep every point for a smooth line.
    const native = e.nativeEvent as PointerEvent;
    const samples = typeof native.getCoalescedEvents === 'function' ? native.getCoalescedEvents() : [];
    const points = samples.length ? samples : [native];
    const before = stroke.length;
    for (const ev of points) stroke.push(toPoint(ev.clientX, ev.clientY, rect));
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const dpr = window.devicePixelRatio || 1;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    inkStyle(ctx, rect.width, canvas);
    paintStroke(ctx, stroke, rect.width, before);
  };

  const endStroke = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    if (activeId.current === e.pointerId) activeId.current = null;
  };

  const clear = () => {
    strokes.current = [];
    setResult(null);
    draw();
  };

  const undo = () => {
    strokes.current.pop();
    setResult(null);
    draw();
  };

  // Score by overlap of pixel masks: the glyph against the ink you drew.
  const check = () => {
    const s = size();
    const dpr = window.devicePixelRatio || 1;
    const n = Math.round(s * dpr);
    const glyph = document.createElement('canvas');
    const ink = document.createElement('canvas');
    glyph.width = ink.width = n;
    glyph.height = ink.height = n;
    const g = glyph.getContext('2d');
    const k = ink.getContext('2d');
    if (!g || !k) return;

    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.font = GLYPH_FONT(s);
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillStyle = '#000';
    g.fillText(char.hanzi, s / 2, s / 2 + s * 0.02);

    k.setTransform(dpr, 0, 0, dpr, 0, 0);
    k.strokeStyle = '#000';
    k.lineWidth = s * 0.05;
    k.lineCap = 'round';
    k.lineJoin = 'round';
    for (const stroke of strokes.current) {
      if (stroke.length === 0) continue;
      k.beginPath();
      k.moveTo(stroke[0].x * s, stroke[0].y * s);
      for (const p of stroke.slice(1)) k.lineTo(p.x * s, p.y * s);
      if (stroke.length === 1) k.lineTo(stroke[0].x * s + 0.01, stroke[0].y * s);
      k.stroke();
    }

    // A tolerance band around the glyph: a normal pen stroke is wider than a
    // thin serif line, so ink just beside the line still counts as on it.
    const tolerance = document.createElement('canvas');
    tolerance.width = tolerance.height = n;
    const t = tolerance.getContext('2d');
    if (!t) return;
    t.setTransform(dpr, 0, 0, dpr, 0, 0);
    t.font = GLYPH_FONT(s);
    t.textAlign = 'center';
    t.textBaseline = 'middle';
    t.fillStyle = '#000';
    t.strokeStyle = '#000';
    t.lineWidth = s * 0.07;
    t.lineJoin = 'round';
    t.fillText(char.hanzi, s / 2, s / 2 + s * 0.02);
    t.strokeText(char.hanzi, s / 2, s / 2 + s * 0.02);

    const gd = g.getImageData(0, 0, n, n).data;
    const kd = k.getImageData(0, 0, n, n).data;
    const td = t.getImageData(0, 0, n, n).data;
    let glyphPx = 0, inkPx = 0, overlap = 0, inkNear = 0;
    for (let i = 3; i < gd.length; i += 4) {
      const onGlyph = gd[i] > 127;
      const onInk = kd[i] > 127;
      const nearGlyph = td[i] > 127;
      if (onGlyph) glyphPx++;
      if (onInk) inkPx++;
      if (onGlyph && onInk) overlap++;
      if (onInk && nearGlyph) inkNear++;
    }
    setResult({
      covered: glyphPx ? Math.min(1, overlap / glyphPx) : 0,
      onLines: inkPx ? inkNear / inkPx : 0,
    });
  };

  const go = (next: number) => {
    strokes.current = [];
    setResult(null);
    setIndex((next + TRACE_CHARS.length) % TRACE_CHARS.length);
  };

  return (
    <div className="space-y-10">
      <header className="rise">
        <p className="eyebrow">Practice by hand</p>
        <h1 className="mt-4 text-[44px] leading-[1.02] sm:text-[60px]">Trace the character</h1>
        <p className="mt-5 max-w-xl text-[18px] leading-relaxed text-muted">
          Trace the faint character with your finger on a phone or tablet, or with a mouse or trackpad on a computer.
          Then check how much of it you covered.
        </p>
      </header>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,420px)_1fr]">
        <div>
          <div ref={wrapRef} className="card mx-auto w-full max-w-[560px] select-none p-3">
            <canvas
              ref={canvasRef}
              aria-label={`Practice pad for ${char.hanzi}`}
              className="block aspect-square w-full touch-none cursor-crosshair select-none rounded-xl bg-paper text-ink"
              onPointerDown={onDown}
              onPointerMove={onMove}
              onPointerUp={endStroke}
              onPointerCancel={endStroke}
              onLostPointerCapture={endStroke}
              onContextMenu={(e) => e.preventDefault()}
            />
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <button type="button" onClick={undo} className="btn-secondary">Undo</button>
            <button type="button" onClick={clear} className="btn-secondary">Clear</button>
            <button type="button" onClick={() => setShowGuide((v) => !v)} className="btn-secondary">
              {showGuide ? 'Hide guide' : 'Show guide'}
            </button>
            <button type="button" onClick={check} className="btn-primary">Check my trace</button>
          </div>
        </div>

        <div className="space-y-6">
          <div className="card flex items-start justify-between gap-4 p-6">
            <div>
              <div className="hanzi text-[72px] leading-none">{char.hanzi}</div>
              <div className="mt-3 font-display text-xl">{char.pinyin}</div>
              <div className="text-muted">{char.english}</div>
            </div>
            <AudioButton text={char.hanzi} label={`Hear ${char.hanzi}`} size="lg" variant="solid" />
          </div>

          <div className="rounded-xl bg-accent-soft p-5">
            <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-accent">Stroke rule</p>
            <p className="mt-1 text-[16px] leading-relaxed">{char.tip}</p>
          </div>

          {link && (
            <p className="text-[16px] text-muted">
              Seen in a lesson: <span className="hanzi text-ink">{link.word.hanzi}</span> ({link.word.pinyin}, {link.word.english}).{' '}
              <a href={href.lesson(link.lessonId)} className="font-medium text-accent underline-offset-4 hover:underline">
                Open “{link.lessonTitle}”
              </a>
            </p>
          )}

          <div className="card p-6" aria-live="polite">
            {result ? (
              <div className="space-y-2">
                <p className="text-[17px]">
                  You covered <span className="numeral font-semibold">{Math.round(result.covered * 100)}%</span> of the character.
                </p>
                <p className="text-[17px]">
                  <span className="numeral font-semibold">{Math.round(result.onLines * 100)}%</span> of your ink stayed on it.
                </p>
                <p className="text-[15px] text-muted">
                  {result.covered >= 0.6 && result.onLines >= 0.6
                    ? 'Good. Try the next character, or trace this one again without the guide.'
                    : result.covered < 0.6
                      ? 'Cover more of the shape. Slow down and follow the faint lines.'
                      : 'You drew outside the lines. Keep your strokes inside the faint shape.'}
                </p>
              </div>
            ) : (
              <p className="text-[16px] text-muted">
                Trace the character, then press Check. The check measures shape overlap, not stroke order.
              </p>
            )}
          </div>

          <div className="flex items-center justify-between gap-3">
            <button type="button" onClick={() => go(index - 1)} className="btn-secondary">
              <Icon name="back" /> Previous
            </button>
            <span className="numeral text-[15px] text-muted">{index + 1} / {TRACE_CHARS.length}</span>
            <button type="button" onClick={() => go(index + 1)} className="btn-primary">
              Next <Icon name="next" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
