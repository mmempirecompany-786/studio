'use client';

import { useState, useEffect } from 'react';

type OrderDateProps = {
  date: Date;
  options?: Intl.DateTimeFormatOptions;
}

export function OrderDate({ date, options }: OrderDateProps) {
  const [dateString, setDateString] = useState('');

  useEffect(() => {
    // This code now runs only on the client, after the initial render.
    setDateString(new Date(date).toLocaleString(undefined, options));
  }, [date, options]);

  if (!dateString) {
    // Render nothing on the server and during the initial client render.
    // This avoids the hydration mismatch.
    return null;
  }

  return <>{dateString}</>;
}
