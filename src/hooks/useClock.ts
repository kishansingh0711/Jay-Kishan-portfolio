import { useEffect, useState } from 'react'

/** Live 24-hour clock (HH:MM) for a given IANA timezone, e.g. Asia/Kolkata. */
export function useClock(timeZone: string): string {
  const format = () =>
    new Intl.DateTimeFormat('en-GB', {
      timeZone,
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    }).format(new Date())

  const [time, setTime] = useState(format)
  useEffect(() => {
    const id = window.setInterval(() => setTime(format()), 5000)
    setTime(format())
    return () => window.clearInterval(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeZone])
  return time
}
