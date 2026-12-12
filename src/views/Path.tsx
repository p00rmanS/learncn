import { DRAMA_PATH, WORK_PATH, type PathWeek } from '../data/path';
import { LESSONS } from '../data/lessons';
import { STORIES } from '../data/stories';
import { href } from '../lib/router';
import { useStore } from '../lib/store';

export default function Path() {
  const { progress } = useStore();
  const lessonById = new Map(LESSONS.map((l) => [l.id, l]));
  const storyById = new Map(STORIES.map((s) => [s.id, s]));

  return (
    <div className="space-y-16">
      <header className="rise">
        <p className="eyebrow">Learning routes</p>
        <h1 className="mt-4 text-[44px] leading-[1.02] sm:text-[60px]">Your paths</h1>
        <p className="mt-5 max-w-xl text-[18px] leading-relaxed text-muted">
          Two routes built from the lessons in this app. Each one is a week-by-week plan with a real task for every week.
        </p>
      </header>

      <PathSection
        id="drama"
        title="Drama path"
        intro="Twelve weeks at about 40 minutes a day, from zero to watching simple Chinese dramas with Chinese subtitles. Be realistic: in 12 weeks you will follow simple scenes and key lines, not every word at native speed. Keep watching after week 12."
        weeks={DRAMA_PATH}
        lessonById={lessonById}
        storyById={storyById}
        done={progress.completed}
      />

      <PathSection
        id="work"
        title="Hong Kong work prep"
        intro="Eight weeks of sentence structure and work phrases, from zero basics. Hong Kong workplaces mostly speak Cantonese and write in traditional characters. This path teaches Mandarin in simplified characters, so it does not yet cover those. Use it as the Mandarin and sentence foundation, then add Cantonese and traditional characters separately."
        weeks={WORK_PATH}
        lessonById={lessonById}
        storyById={storyById}
        done={progress.completed}
      />
    </div>
  );
}

function PathSection({
  id,
  title,
  intro,
  weeks,
  lessonById,
  storyById,
  done,
}: {
  id: string;
  title: string;
  intro: string;
  weeks: PathWeek[];
  lessonById: Map<string, { id: string; title: string }>;
  storyById: Map<string, { id: string; title: string }>;
  done: Record<string, unknown>;
}) {
  const allLessonIds = weeks.flatMap((w) => w.lessons);
  const uniqueIds = new Set(allLessonIds);
  const doneLessons = [...uniqueIds].filter((lid) => done[lid]).length;

  return (
    <section aria-labelledby={`path-${id}`} className="space-y-8">
      <div>
        <h2 id={`path-${id}`} className="text-[32px] font-bold leading-tight">{title}</h2>
        <p className="mt-3 max-w-xl text-[17px] leading-relaxed text-muted">{intro}</p>
        <p className="numeral mt-5 text-[15px] text-muted">{doneLessons} of {uniqueIds.size} lessons done</p>
        <div className="mt-2 h-px w-full bg-line">
          <div
            className="h-px bg-accent transition-[width] duration-700"
            style={{ width: `${(doneLessons / Math.max(uniqueIds.size, 1)) * 100}%` }}
          />
        </div>
      </div>

      <ol className="space-y-8">
        {weeks.map((w) => {
          const lessons = w.lessons.map((lid) => lessonById.get(lid)).filter((l): l is { id: string; title: string } => !!l);
          const stories = w.stories.map((sid) => storyById.get(sid)).filter((s): s is { id: string; title: string } => !!s);
          const weekDone = lessons.length > 0 && lessons.every((l) => done[l.id]);
          return (
            <li key={`${id}-${w.week}`} className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
              <div className="flex items-baseline justify-between gap-4">
                <p className="numeral text-[14px] font-semibold text-accent">Week {w.week}</p>
                {weekDone && <span className="text-[14px] font-medium text-accent">Done</span>}
              </div>
              <h3 className="mt-2 text-[26px] font-bold leading-tight">{w.title}</h3>
              <p className="mt-2 text-[17px] leading-relaxed text-muted">{w.goal}</p>

              <div className="mt-5">
                <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-muted">Lessons</p>
                <ul className="mt-2 grid gap-2 sm:grid-cols-2">
                  {lessons.map((l) => (
                    <li key={l.id}>
                      <a
                        href={href.lesson(l.id)}
                        className="flex min-h-[44px] items-center justify-between gap-3 rounded-xl border border-line bg-paper px-4 py-2 text-[16px] transition-colors hover:border-ink/40"
                      >
                        <span>{l.title}</span>
                        {!!done[l.id] && <span className="text-accent" aria-label="complete">✓</span>}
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
                      <li key={s.id}>
                        <a
                          href={href.story(s.id)}
                          className="inline-flex min-h-[44px] items-center rounded-full border border-line px-4 text-[16px] transition-colors hover:border-ink/40"
                        >
                          {s.title}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-6 rounded-xl bg-accent-soft p-4">
                <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-accent">Task this week</p>
                <p className="mt-1 text-[16px] leading-relaxed">{w.dramaTask}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
