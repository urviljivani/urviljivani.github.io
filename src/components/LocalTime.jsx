import { useEffect, useState } from 'react'

const format = new Intl.DateTimeFormat('en-US', {
  timeZone: 'Asia/Kolkata',
  hour: 'numeric',
  minute: '2-digit',
})

// Live clock for Bangalore. Ticks on each minute boundary rather than polling.
export default function LocalTime() {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    let timer
    const tick = () => {
      const d = new Date()
      setNow(d)
      timer = setTimeout(tick, 60_000 - (d.getSeconds() * 1000 + d.getMilliseconds()))
    }
    tick()
    return () => clearTimeout(timer)
  }, [])

  return (
    <time dateTime={now.toISOString()} className="clock">
      {format.format(now)}
    </time>
  )
}
