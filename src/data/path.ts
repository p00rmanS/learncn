/**
 * The 12-week "Drama path": a realistic route from zero to watching simple
 * Chinese TV dramas with Chinese subtitles. Lessons and stories are linked by
 * id, so the path stays in step with the rest of the app.
 *
 * Honest scope: 12 weeks at about 40 minutes a day gets you to simple
 * dialogue and the most common words in romance and everyday drama scenes.
 * You will catch the gist and key lines, not every word at native speed.
 */

export type PathWeek = {
  week: number;
  title: string;
  goal: string;
  lessons: string[];
  stories: string[];
  /** What to do with a real drama this week. */
  dramaTask: string;
};

export const DRAMA_PATH: PathWeek[] = [
  {
    week: 1,
    title: 'Sounds and tones',
    goal: 'Hear the four tones and the neutral tone, so you can tell words apart.',
    lessons: ['sounds', 'tones', 'neutral', 'sandhi'],
    stories: ['little-cat'],
    dramaTask: 'Watch two minutes with the sound on and pause on any short phrase you can repeat.',
  },
  {
    week: 2,
    title: 'Greetings and numbers',
    goal: 'Greet people, count, and say your name and age.',
    lessons: ['greetings', 'intro', 'numbers'],
    stories: ['first-day'],
    dramaTask: 'Find the greetings and the first names in a scene. Write down the ones you catch.',
  },
  {
    week: 3,
    title: 'Questions and survival',
    goal: 'Ask questions with 吗 and 呢, and handle everyday situations.',
    lessons: ['questions', 'qwords', 'survival'],
    stories: ['restaurant', 'lost-phone'],
    dramaTask: 'Listen for 吗 at the end of questions. Repeat each one out loud.',
  },
  {
    week: 4,
    title: 'Family and people',
    goal: 'Name family members and describe how people look.',
    lessons: ['family', 'describe', 'appearance', 'family2'],
    stories: ['birthday'],
    dramaTask: 'Track who is related to whom in one episode. Note the family words you hear.',
  },
  {
    week: 5,
    title: 'Feelings and opinions',
    goal: 'Say how you feel, what you like, and react to what others say.',
    lessons: ['feelings', 'opinions', 'likes', 'reactions', 'fillers'],
    stories: ['rainy-day'],
    dramaTask: 'Watch a scene with strong emotion. Write down the feeling words, such as 开心, 难过 and 生气.',
  },
  {
    week: 6,
    title: 'Time, plans and dates',
    goal: 'Talk about when things happen and make plans.',
    lessons: ['time', 'dates', 'plans', 'timing', 'timeclauses'],
    stories: ['morning'],
    dramaTask: 'Find the time words in a date or meeting scene: 明天, 下午, 晚上.',
  },
  {
    week: 7,
    title: 'Food and eating out',
    goal: 'Order food, ask for the bill and say what you can and cannot eat.',
    lessons: ['menu', 'diet', 'paying', 'hotpot', 'breakfast'],
    stories: ['hotpot-night'],
    dramaTask: 'Watch a meal scene. Find the lines about ordering and paying, and repeat them.',
  },
  {
    week: 8,
    title: 'Getting around',
    goal: 'Ask for directions, take a taxi, and use transport.',
    lessons: ['directions', 'transport', 'taxi', 'metro', 'cinema'],
    stories: ['metro-ride'],
    dramaTask: 'Find a scene where someone gives directions or takes a taxi. Note the place words.',
  },
  {
    week: 9,
    title: 'Work and school',
    goal: 'Talk about jobs, the workplace and studying.',
    lessons: ['jobs', 'workplace', 'interview', 'office'],
    stories: ['haircut-story'],
    dramaTask: 'Watch a work scene. Pick out the job words and how people address a boss or colleague.',
  },
  {
    week: 10,
    title: 'Compliments, apologies and wishes',
    goal: 'Give compliments, apologise, and say why things happen.',
    lessons: ['compliments', 'apology', 'wishes', 'because', 'compare', 'experience'],
    stories: ['park-day'],
    dramaTask: 'Listen for 对不起 and 不好意思 in a conflict scene. Note the tone and the reply.',
  },
  {
    week: 11,
    title: 'Health and emergencies',
    goal: 'Describe pain, see a doctor, and ask for help.',
    lessons: ['health', 'hospital', 'pharmacy', 'emergency', 'phone'],
    stories: ['hospital-visit'],
    dramaTask: 'Watch a hospital or phone scene. Identify the questions the characters ask.',
  },
  {
    week: 12,
    title: 'Put it together',
    goal: 'Read and listen to full short stories and watch a drama with Chinese subtitles.',
    lessons: ['signs-everyday', 'learner-phrases'],
    stories: ['spring-festival', 'exchange-money', 'hide-seek'],
    dramaTask: 'Watch one full episode with Chinese subtitles. Stop after each scene and say its main point.',
  },
];

/**
 * Hong Kong work prep. Mandarin-first, and built from the sentence structure up.
 * Hong Kong workplaces mostly use Cantonese, and written Chinese there uses
 * traditional characters. This path does not cover either yet.
 */
export const WORK_PATH: PathWeek[] = [
  {
    week: 1,
    title: 'Sentence basics',
    goal: 'Build a simple sentence: subject, then verb, then object. Use adjectives and ask questions.',
    lessons: ['intro', 'adjectives', 'questions', 'qwords'],
    stories: [],
    dramaTask: 'Say three short sentences about your own day. Subject first, then the verb, then the object.',
  },
  {
    week: 2,
    title: 'Time, place and order',
    goal: 'Put time and place in the right spot, before the verb: 我明天在公司工作.',
    lessons: ['zai', 'time', 'routine', 'timing'],
    stories: ['morning'],
    dramaTask: 'Describe your schedule for tomorrow. Put the time and place before the verb every time.',
  },
  {
    week: 3,
    title: 'Past, change and experience',
    goal: 'Say what happened, what changed, and what you have done before.',
    lessons: ['le', 'experience', 'measure2', 'frequency'],
    stories: [],
    dramaTask: 'Tell someone what you did yesterday. Use 了 for what happened and 过 for past experience.',
  },
  {
    week: 4,
    title: 'Work basics',
    goal: 'Name jobs, places at work and the words for work.',
    lessons: ['jobs', 'workplace', 'office', 'learner-phrases'],
    stories: [],
    dramaTask: 'Introduce your job in three sentences: what you do, where, and with whom.',
  },
  {
    week: 5,
    title: 'Phone, booking and service',
    goal: 'Handle calls, bookings and customer requests.',
    lessons: ['phone', 'online', 'booking', 'service2'],
    stories: ['lost-phone'],
    dramaTask: 'Make a short phone call in Mandarin to book a table or a room. Write down the key phrases.',
  },
  {
    week: 6,
    title: 'Reasons and choices',
    goal: 'Explain why something happened and offer or choose options.',
    lessons: ['because', 'choices', 'timeclauses', 'gram-jieguo'],
    stories: [],
    dramaTask: 'Explain a delay with 因为…所以…. Then offer two options and ask which one the other person wants.',
  },
  {
    week: 7,
    title: 'Polite and professional phrases',
    goal: 'Say what you can and must do, suggest, and interview for a role.',
    lessons: ['interview', 'gram-modals', 'gram-buru', 'gram-buguo', 'gram-yiwei'],
    stories: [],
    dramaTask: 'Practise a short job interview: introduce yourself, say your strengths, and ask one question.',
  },
  {
    week: 8,
    title: 'Full practice',
    goal: 'Use everything together in real situations, from greetings to ordinal numbers and durations.',
    lessons: ['signs-everyday', 'gifts-celebrations', 'gram-ordinal', 'gram-duration'],
    stories: ['birthday'],
    dramaTask: 'Record yourself saying a self-introduction, a schedule and a short request. Listen back and fix one thing.',
  },
];
