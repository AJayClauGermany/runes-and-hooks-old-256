export interface Exercise {
  /** Also the export path in `@repo/react` and `@repo/svelte`, and the element's name. */
  slug: `day-${string}`;
  day: number;
  title: string;
  /** Built in both frameworks. The packages' tests hold their components to this. */
  ready: boolean;
}

const titles = [
  'Wiring check',
  'Naughty or Nice',
  'Merry Munch-o-Meter',
  'Jingle Bell Balancer',
  'Heart of Christmas',
  'Present Progress',
  'Misteltoe Metronome',
  'Morse Mischief',
  "Santa's Mysterious Deck of Doubles",
  "Santa's Final Countdown",
  'Pop-up! Spreading the holiday cheer',
  'Tinsel Transformers',
  'Greetings and salutations',
  'Jingle Bell Balancer 2.0',
  'Snowfall Symphony',
  'Sparkling Snowglobes',
  'Lessons from Amazon™',
  'Festive Funds',
  "Santa's Quiz",
  'Polar Lights',
  'Jingle Jokes',
  'Oh the weather outside is frightful',
  'Snowflake Silhouettes',
  'ElfNet Social',
  "Santa's Magical Tracker",
];

const ready = new Set([0]);

/** Svelte Society's Advent of Svelte 2023, after a day 0 that only proves the setup. */
export const source = 'https://advent.sveltesociety.dev/2023';

export const exercises: Exercise[] = titles.map((title, day) => ({
  slug: `day-${String(day).padStart(2, '0')}`,
  day,
  title,
  ready: ready.has(day),
}));

export const readyExercises = exercises.filter((exercise) => exercise.ready);

export const findExercise = (slug: string) => readyExercises.find((e) => e.slug === slug);
