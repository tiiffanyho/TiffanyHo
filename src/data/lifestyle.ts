import mePhoto from '../components/images/home/me.jpg'
import watcard from '../components/images/home/watcard.jpg'
import coffeeCut from '../components/images/passions/coffee.avif'
import danceCut from '../components/images/passions/dancing.avif'
import snowboardCut from '../components/images/passions/snowboard.avif'
import headphonesCut from '../components/images/passions/headphones.avif'
import devicesCut from '../components/images/passions/devices.avif'
import cookingCut from '../components/images/passions/cooking.avif'
import bakingCut from '../components/images/passions/baking.avif'
import readingCut from '../components/images/passions/reading.avif'
import travelingCut from '../components/images/passions/traveling.avif'
import hikingCut from '../components/images/passions/hiking.avif'
import gymCut from '../components/images/passions/gym.avif'

/**
 * Pieces scattered on the Home collage.
 *
 * x / y are the starting position in % of the board, width is in px, rotate in degrees.
 * Hovering a piece lifts it to the front. Keep the middle (~x 25–75, y 35–60) clear for the title.
 *
 * To use a real photo on a polaroid: put it in components/images/home/,
 * import it here, and set `src` (the `emoji` and `color` are only the stand-in).
 */

interface Base {
  id: string
  x: number
  y: number
  width: number
  rotate?: number
}

export type LifestyleItem = Base & (
  | { kind: 'polaroid'; caption: string; src?: string; emoji?: string; color?: string }
  | { kind: 'sticky'; text: string; color: 'yellow' | 'pink' | 'blue' | 'green' }
  | { kind: 'receipt'; title: string; lines: [string, string][]; total: [string, string] }
  | { kind: 'ticket'; top: string; title: string; sub: string; color: string }
  | { kind: 'stamp'; text: string; emoji: string; color: string }
  | { kind: 'idcard'; photo?: string; name: string; program: string; school: string; year: string }
  | { kind: 'postcard'; from: string; to: string; note: string }
  | { kind: 'pill'; text: string }
  | { kind: 'sticker'; emoji: string }
  | { kind: 'cutout'; src: string; alt: string }
  /** painted card with a photo dropped into its photo box (box is in % of the card) */
  | { kind: 'photocard'; card: string; photo: string; alt: string; box: { x: number; y: number; w: number; h: number } }
)

export const lifestyleItems: LifestyleItem[] = [
  { kind: 'photocard', id: 'student', card: watcard, photo: mePhoto, alt: 'my University of Waterloo WatCard', box: { x: 19.1, y: 32.5, w: 31.2, h: 59.7 }, x: 2, y: 4, width: 270, rotate: -5 },
  { kind: 'cutout', id: 'coffee', src: coffeeCut, alt: 'a cup of coffee', x: 29, y: 5, width: 130, rotate: -8 },
  { kind: 'cutout', id: 'reading', src: readingCut, alt: 'a stack of books', x: 45, y: 1, width: 105, rotate: 3 },
  { kind: 'cutout', id: 'traveling', src: travelingCut, alt: 'a passport and boarding pass', x: 59, y: 4, width: 150, rotate: -6 },
  { kind: 'cutout', id: 'ski', src: snowboardCut, alt: 'a snowboarder mid-jump', x: 82, y: 2, width: 135, rotate: 6 },

  { kind: 'cutout', id: 'headphones', src: headphonesCut, alt: 'headphones', x: 7, y: 36, width: 135, rotate: -8 },
  { kind: 'cutout', id: 'devices', src: devicesCut, alt: 'an iPad and phone on the bed', x: 79, y: 42, width: 185, rotate: 8 },

  { kind: 'cutout', id: 'cooking', src: cookingCut, alt: 'a cutting board with pasta ingredients', x: 2, y: 73, width: 240, rotate: -4 },
  { kind: 'cutout', id: 'dance', src: danceCut, alt: 'pointe shoes', x: 24, y: 64, width: 145, rotate: -6 },
  { kind: 'cutout', id: 'hiking', src: hikingCut, alt: 'a hiker overlooking the mountains', x: 46, y: 64, width: 145, rotate: 3 },
  { kind: 'cutout', id: 'baking', src: bakingCut, alt: 'a stand mixer', x: 66, y: 68, width: 130, rotate: -4 },
  { kind: 'cutout', id: 'gym', src: gymCut, alt: 'a kettlebell, dumbbells and a water bottle', x: 84, y: 66, width: 125, rotate: 5 },
]
