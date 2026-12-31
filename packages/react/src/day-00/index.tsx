'use client';

import { Progress } from '@skeletonlabs/skeleton-react';
import { useState } from 'react';

export interface Day00Props {
  label?: string;
  max?: number;
}

export function Day00({ label = 'React', max = 10 }: Day00Props) {
  const [count, setCount] = useState(0);
  const percent = Math.round((count / max) * 100);

  return (
    <section className="card preset-filled-surface-100-900 space-y-4 p-6">
      <h2 className="h4">{label}</h2>
      <Progress value={percent} max={100}>
        {percent}%
      </Progress>
      <button
        type="button"
        className="btn preset-filled-primary-500"
        disabled={count >= max}
        onClick={() => setCount(count + 1)}
      >
        {count} of {max}
      </button>
    </section>
  );
}
