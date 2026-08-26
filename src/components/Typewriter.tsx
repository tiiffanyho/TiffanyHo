import { useEffect, useState } from 'react'

const TEXT =
  'Hey! I\'m Tiffany, a Systems Design Engineer @ The University of Waterloo! ' +
  'I love to build software that do useful things, and I like making them better. ' +
  'Motivated by curiosity, caffeine, and the joy of watching an idea become real. ' +
  'Most importantly, I\'m chasing the same thing: build, learn, repeat.'

const TYPE_SPEED  = 12   // ms per character
const BLUE_WINDOW = 18   // how many recent characters stay blue
const START_DELAY = 350

export default function Typewriter() {
  const [typed, setTyped] = useState(0)
  const [done,  setDone]  = useState(false)

  useEffect(() => {
    const timeout = setTimeout(() => {
      const interval = setInterval(() => {
        setTyped(prev => {
          const next = prev + 1
          if (next >= TEXT.length) {
            clearInterval(interval)
            setTimeout(() => setDone(true), 100)
          }
          return next
        })
      }, TYPE_SPEED)
      return () => clearInterval(interval)
    }, START_DELAY)
    return () => clearTimeout(timeout)
  }, [])

  const blueStart = Math.max(0, typed - BLUE_WINDOW)

  if (done) {
    return <p className="tw-block tw-block--done">{TEXT}</p>
  }

  return (
    <p className="tw-block">
      {blueStart > 0 && (
        <span className="tw-black">{TEXT.slice(0, blueStart)}</span>
      )}
      <span className="tw-blue">{TEXT.slice(blueStart, typed)}</span>
      <span className="tw-cursor" />
    </p>
  )
}
