import { LESSONS, lessonWords } from '../data/lessons';
import type { Word } from '../data/types';

export type TraceLink = { word: Word; lessonId: string; lessonTitle: string };

/**
 * The first lesson word (two or more characters) that contains this character.
 * Used on the Trace page so each character points back to a lesson the learner
 * has already seen. Returns null when no lesson uses the character.
 */
export function findTraceLink(hanzi: string): TraceLink | null {
  for (const lesson of LESSONS) {
    for (const word of lessonWords(lesson)) {
      if (word.hanzi.length >= 2 && word.hanzi.includes(hanzi)) {
        return { word, lessonId: lesson.id, lessonTitle: lesson.title };
      }
    }
  }
  return null;
}
