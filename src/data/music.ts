/**
 * Songs for the little music player in the left column.
 * Put audio files in public/music/ and point `src` at them (e.g. '/music/song.mp3').
 * `cover` is optional: import an image or use a path in public/. Without one, the record shows `color`.
 */
export interface Track {
  title: string
  artist: string
  src?: string
  cover?: string
  color: string
}

export const tracks: Track[] = [
  { title: 'Song title', artist: 'Artist', color: '#8a6030' },
  { title: 'Another song', artist: 'Artist', color: '#bf6e6e' },
  { title: 'One more', artist: 'Artist', color: '#5e8a5e' },
]
