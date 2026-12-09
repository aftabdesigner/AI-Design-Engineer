'use client';

import { useEffect, useState } from 'react';

const format = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Karachi' });

/** My local time, so people in other time zones see when I'm online. Filled in after hydration. */
export function LocalTime() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const update = () => setTime(format.format(new Date()));
    update();
    const id = setInterval(update, 15_000);
    return () => clearInterval(id);
  }, []);

  return (
    <span className="font-mono text-micro uppercase tracking-wide text-fg-subtle tabular-nums">
      Lahore <span className="text-fg-muted">{time ?? '--:--'}</span>
    </span>
  );
}
