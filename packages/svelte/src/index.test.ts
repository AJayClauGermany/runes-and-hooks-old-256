import { readyExercises } from '@repo/exercises';
import { expect, test } from 'vitest';
import { days } from '.';

test('has a component for each exercise that is ready', () => {
  expect(Object.keys(days)).toEqual(readyExercises.map((exercise) => exercise.slug));
});
