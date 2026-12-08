import { useEffect, useRef, useState } from 'react'
import { tracks } from '../data/music'

function fmt(s: number) {
  if (!Number.isFinite(s)) return '0:00'
  return `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`
}

export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [idx, setIdx] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [time, setTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const track = tracks[idx]
  const playable = Boolean(track?.src)

  // when the song changes, keep playing if we were playing
  useEffect(() => {
    const a = audioRef.current
    if (!a) return
    setTime(0)
    if (playing && playable) a.play().catch(() => setPlaying(false))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idx])

  if (!track) return null

  function toggle() {
    const a = audioRef.current
    if (!a || !playable) return
    if (a.paused) a.play().then(() => setPlaying(true)).catch(() => setPlaying(false))
    else { a.pause(); setPlaying(false) }
  }
  const step = (d: number) => setIdx(i => (i + d + tracks.length) % tracks.length)

  function seek(e: React.MouseEvent<HTMLDivElement>) {
    const a = audioRef.current
    if (!a || !duration) return
    const r = e.currentTarget.getBoundingClientRect()
    a.currentTime = ((e.clientX - r.left) / r.width) * duration
  }

  const pct = duration ? (time / duration) * 100 : 0

  return (
    <div className="card card-music">
      {playable && (
        <audio
          ref={audioRef}
          src={track.src}
          preload="metadata"
          onTimeUpdate={e => setTime(e.currentTarget.currentTime)}
          onLoadedMetadata={e => setDuration(e.currentTarget.duration)}
          onEnded={() => step(1)}
        />
      )}

      <div className="mp-row">
        <div className={`mp-disc${playing ? ' is-spinning' : ''}`} aria-hidden="true">
          {track.cover
            ? <img src={track.cover} alt="" />
            : <span className="mp-label" style={{ background: track.color }} />}
        </div>

        <div className="mp-info">
          <p className="mp-kicker">{playing ? 'now playing' : 'on repeat'}</p>
          <p className="mp-title">{track.title}</p>
          <p className="mp-artist">{track.artist}</p>
        </div>

        <div className="mp-controls">
          <button type="button" className="mp-btn" onClick={() => step(-1)} aria-label="Previous song">
            <svg viewBox="0 0 24 24"><path d="M6 5h2v14H6zM20 5v14L9 12z" /></svg>
          </button>
          <button
            type="button"
            className="mp-btn mp-btn--play"
            onClick={toggle}
            disabled={!playable}
            aria-label={playing ? 'Pause' : 'Play'}
            title={playable ? undefined : 'No audio added for this song yet'}
          >
            {playing
              ? <svg viewBox="0 0 24 24"><path d="M7 5h4v14H7zM13 5h4v14h-4z" /></svg>
              : <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>}
          </button>
          <button type="button" className="mp-btn" onClick={() => step(1)} aria-label="Next song">
            <svg viewBox="0 0 24 24"><path d="M16 5h2v14h-2zM4 5v14l11-7z" /></svg>
          </button>
        </div>
      </div>

      <div className="mp-progress">
        <span>{fmt(time)}</span>
        <div className="mp-bar" onClick={seek} role="presentation">
          <div className="mp-bar-fill" style={{ width: `${pct}%` }} />
        </div>
        <span>{fmt(duration)}</span>
      </div>
    </div>
  )
}
