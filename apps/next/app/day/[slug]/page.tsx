import { findExercise, readyExercises } from '@repo/exercises';
import { days } from '@repo/react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return readyExercises.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return { title: findExercise(slug)?.title };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const exercise = findExercise(slug);
  const Day = days[slug];
  if (!exercise || !Day) notFound();

  return (
    <>
      <h1 className="h2">{exercise.title}</h1>
      <Day />
    </>
  );
}
