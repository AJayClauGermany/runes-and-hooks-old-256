import '@repo/tailwind-config/styles.css';
import type { Metadata } from 'next';
import Link from 'next/link';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: { default: 'Advent of React', template: '%s · Advent of React' },
  description: 'The Advent of Svelte 2023 challenges in React 19',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body data-theme="cerberus">
        <main className="mx-auto max-w-2xl space-y-6 p-8">
          <Link href="/" className="anchor">
            Advent of React
          </Link>
          {children}
        </main>
      </body>
    </html>
  );
}
