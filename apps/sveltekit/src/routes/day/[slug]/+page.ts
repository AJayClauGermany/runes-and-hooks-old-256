import { findExercise, readyExercises } from '@repo/exercises';
import { error } from '@sveltejs/kit';
import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () => readyExercises.map(({ slug }) => ({ slug }));

export const load: PageLoad = ({ params }) => {
  const exercise = findExercise(params.slug);
  if (!exercise) error(404, 'Not found');
  return { exercise };
};
