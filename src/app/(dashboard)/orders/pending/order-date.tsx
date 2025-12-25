'use client';

import { useState, useEffect } from 'react';

export function OrderDate({ date }: { date: Date }) {
  const [dateString, setDateString] = useState('');

  useEffect(() => {
    setDateString(date.toLocaleString());
  }, [date]);

  return <>{dateString}</>;
}
