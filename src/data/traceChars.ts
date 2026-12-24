/**
 * Characters for the tracing pad. Each one is a simple shape with a stroke
 * rule that a learner can check by eye. The pad measures where you draw, not
 * the order you draw in; the stroke-order lesson covers the order.
 */
export type TraceChar = {
  hanzi: string;
  pinyin: string;
  english: string;
  tip: string;
};

export const TRACE_CHARS: TraceChar[] = [
  { hanzi: '一', pinyin: 'yī', english: 'one', tip: 'One horizontal stroke, from left to right.' },
  { hanzi: '二', pinyin: 'èr', english: 'two', tip: 'Two horizontal strokes. Draw the top one first, then the longer bottom one.' },
  { hanzi: '三', pinyin: 'sān', english: 'three', tip: 'Three horizontal strokes, top to bottom. Keep them evenly spaced.' },
  { hanzi: '火', pinyin: 'huǒ', english: 'fire', tip: 'Two short dots first, then a left-falling stroke and a right-falling stroke that spread apart below them.' },
  { hanzi: '人', pinyin: 'rén', english: 'person', tip: 'A left-falling stroke first, then a right-falling stroke that starts partway down the first one.' },
  { hanzi: '口', pinyin: 'kǒu', english: 'mouth', tip: 'Draw the left side, the top, and the right side, then close the bottom last.' },
  { hanzi: '大', pinyin: 'dà', english: 'big', tip: 'Horizontal first, then a left-falling stroke, then a right-falling stroke.' },
  { hanzi: '木', pinyin: 'mù', english: 'wood; tree', tip: 'Horizontal first, then the two falling strokes, then the vertical stroke down the middle.' },
  { hanzi: '日', pinyin: 'rì', english: 'sun; day', tip: 'Draw the box first, then the middle horizontal line inside it.' },
  { hanzi: '上', pinyin: 'shàng', english: 'up; on top', tip: 'Short horizontal, then the vertical down the middle, then the long horizontal at the bottom.' },
];
