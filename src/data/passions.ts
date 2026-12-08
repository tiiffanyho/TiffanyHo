import cooking from '../components/images/passions/cooking.avif'
import baking from '../components/images/passions/baking.avif'
import gym from '../components/images/passions/gym.avif'
import reading from '../components/images/passions/reading.avif'
import painting from '../components/images/passions/painting.avif'
import drawing from '../components/images/passions/drawing.avif'
import hiking from '../components/images/passions/hiking.avif'
import traveling from '../components/images/passions/traveling.avif'
import dancing from '../components/images/passions/dancing.avif'
import snowboarding from '../components/images/passions/snowboard.avif'
import music from '../components/images/passions/headphones.avif'

/**
 * The Passions collage. Each piece is a cut-out sticker.
 *
 * x / y: position in % of the board, width in px (on a ~1000px-wide board),
 * rotate in degrees. Pieces without an image show the emoji as a sticker.
 * The blurb shows when you hover a piece.
 */
export interface Passion {
  title: string
  blurb: string
  src?: string
  emoji?: string
  x: number
  y: number
  width: number
  rotate?: number
}

export const passions: Passion[] = [
  { title: 'cooking', src: cooking, blurb: 'Trying new recipes and feeding the people I love.', x: 0, y: 4, width: 355, rotate: -4 },
  { title: 'baking', src: baking, blurb: 'Butter, flour, and a lot of patience.', x: 29, y: 0, width: 230, rotate: 3 },
  { title: 'reading', src: reading, blurb: 'Always in the middle of a book (or three).', x: 48, y: 1, width: 175, rotate: -2 },
  { title: 'traveling', src: traveling, blurb: 'Exploring new places, foods, and cultures whenever I can.', x: 63, y: 5, width: 255, rotate: 7 },
  { title: 'painting', src: painting, blurb: 'Colour, texture, and no undo button.', x: 0, y: 50, width: 135, rotate: -4 },
  { title: 'gym', src: gym, blurb: 'Lifting keeps me grounded, and it\'s my favourite way to reset after a long day.', x: 11, y: 46, width: 215, rotate: 4 },
  { title: 'hiking', src: hiking, blurb: 'Fresh air, good views, and a trail I haven\'t done yet.', x: 31, y: 47, width: 235, rotate: -2 },
  { title: 'drawing', src: drawing, blurb: 'Sketching is how I slow down and notice the little things.', x: 51, y: 58, width: 255, rotate: -6 },
  { title: 'dancing', src: dancing, blurb: 'Dance has been part of my life for years, including helping teach classes at A.B Dance.', x: 86, y: 62, width: 140, rotate: 6 },
  { title: 'snowboarding', src: snowboarding, blurb: 'Winter means early mornings on the hill.', x: 84, y: 4, width: 155, rotate: 8 },
  { title: 'music', src: music, blurb: 'Headphones on, always. A good playlist makes everything better.', x: 73, y: 46, width: 145, rotate: -6 },
]
