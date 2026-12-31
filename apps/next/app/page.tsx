import { exercises } from '@repo/exercises';
import Link from 'next/link';

export default function Home() {
  return (
    <>
      <h1 className="h1">React 19</h1>
      <ol className="space-y-2">
        {exercises.map(({ slug, day, title, ready }) => (
          <li key={slug} className={ready ? undefined : 'opacity-50'}>
            {day}.{' '}
            {ready ? (
              <Link href={`/day/${slug}`} className="anchor">
                {title}
              </Link>
            ) : (
              title
            )}
          </li>
        ))}
      </ol>
    </>
  );
}
