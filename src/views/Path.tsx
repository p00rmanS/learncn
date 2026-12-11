import { DRAMA_PATH } from '../data/path';
import { LESSONS } from '../data/lessons';
import { STORIES } from '../data/stories';
import { href } from '../lib/router';
import { useStore } from '../lib/store';

export default function Path() {
  const { progress } = useStore();
  const lessonById = new Map(LESSONS.map((l) => [l.id, l]));
  const storyById = new Map(STORIES.map((s) => [s.id, s]));

  const allLessonIds = DRAMA_PATH.flatMap((w) => w.lessons);
  const doneLessons = allLessonIds.filter((id) => progress.completed[id]).length;
  const totalLessons = new Set(allLessonIds).size;

  return (
    <div className="space-y-10">
      <header className="rise">
        <p className="eyebrow">A 12-week route</p>
        <h1 className="mt-4 text-[44px] leading-[1.02] sm:text-[60px]">Drama path</h1>
        <p className="mt-5 max-w-xl text-[18px] leading-relaxed text-muted">
          Twelve weeks at about 40 minutes a day, from zero to watching simple Chinese dramas with Chinese subtitles.
          Each week has lessons, stories and one task to do with a real show.
        </p>
        <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-muted">
          Be realistic: in 12 weeks you will follow simple scenes and key lines, not every word at native speed.
          Most people need months more to follow a full episode. Keep watching after week 12.
        </p>
        <p className="numeral mt-6 text-[15px] text-muted">
          {doneLessons} of {totalLessons} path lessons done
        </p>
        <div className="mt-2 h-px w-full bg-line">
          <div
            className="h-px bg-accent transition-[width] duration-700"
            style={{ width: `${(doneLessons / Math.max(totalLessons, 1)) * 100}%` }}
          />
        </div>
      </header>

      <ol className="space-y-8">
        {DRAMA_PATH.map((w) => {
          const lessons = w.lessons.map((id) => lessonById.get(id)).filter(Boolean);
          const stories = w.stories.map((id) => storyById.get(id)).filter(Boolean);
          const weekDone = lessons.length > 0 && lessons.every((l) => progress.completed[l!.id]);
          return (
            <li key={w.week} className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
              <div className="flex items-baseline justify-between gap-4">
                <p className="numeral text-[14px] font-semibold text-accent">Week {w.week}</p>
                {weekDone && <span className="text-[14px] font-medium text-accent">Done</span>}
              </div>
              <h2 className="mt-2 text-[26px] font-bold leading-tight">{w.title}</h2>
              <p className="mt-2 text-[17px] leading-relaxed text-muted">{w.goal}</p>

              <div className="mt-5">
                <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-muted">Lessons</p>
                <ul className="mt-2 grid gap-2 sm:grid-cols-2">
                  {lessons.map((l) => (
                    <li key={l!.id}>
                      <a
                        href={href.lesson(l!.id)}
                        className="flex min-h-[44px] items-center justify-between gap-3 rounded-xl border border-line bg-paper px-4 py-2 text-[16px] transition-colors hover:border-ink/40"
                      >
                        <span>{l!.title}</span>
                        {progress.completed[l!.id] && <span className="text-accent" aria-label="complete">✓</span>}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {stories.length > 0 && (
                <div className="mt-5">
                  <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-muted">Stories</p>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {stories.map((s) => (
                      <li key={s!.id}>
                        <a
                          href={href.story(s!.id)}
                          className="inline-flex min-h-[44px] items-center rounded-full border border-line px-4 text-[16px] transition-colors hover:border-ink/40"
                        >
                          {s!.title}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-6 rounded-xl bg-accent-soft p-4">
                <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-accent">Drama task</p>
                <p className="mt-1 text-[16px] leading-relaxed">{w.dramaTask}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
