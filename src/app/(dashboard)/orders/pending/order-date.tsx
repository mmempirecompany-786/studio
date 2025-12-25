'use client';

import { useState, useEffect } from 'react';

export function OrderDate({ date }: { date: Date }) {
  const [dateString, setDateString] = useState('');

  useEffect(() => {
    // This code now runs only on the client, after the initial render.
    setDateString(new Date(date).toLocaleString());
  }, [date]);

  if (!dateString) {
    // Render nothing on the server and during the initial client render.
    return null;
  }

  return <>{dateString}</>;
}
