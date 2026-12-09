import mePhoto from '../components/images/home/me.avif'
import rocks from '../components/images/life/rocks.avif'
import chairlift from '../components/images/life/chairlift.avif'
import portrait from '../components/images/life/portrait.avif'
import pasta from '../components/images/life/pasta.avif'
import forest from '../components/images/life/forest.avif'
import dusk from '../components/images/life/dusk.avif'
import birthday from '../components/images/life/birthday.avif'
import city from '../components/images/life/city.avif'
import lizard from '../components/images/life/lizard.avif'
import boat from '../components/images/life/boat.avif'
import peace from '../components/images/life/peace.avif'
import smores from '../components/images/life/smores.avif'
import glass from '../components/images/life/glass.avif'
import sunset from '../components/images/life/sunset.avif'

/**
 * Photos for the "my life" feed (VSCO style).
 *
 * To add one: put the photo in components/images/life/, import it here, and add an entry.
 *  - ratio: the photo's width / height (e.g. 4 / 5 portrait, 3 / 2 landscape, 1 square)
 *  - caption: short, lowercase reads best
 *  - meta: optional place / date line
 * Entries without `src` show as a soft blank tile (tone) until a photo is added.
 */
export interface GalleryPhoto {
  id: string
  src?: string
  ratio: number
  caption: string
  meta?: string
  tone?: string
}

export const gallery: GalleryPhoto[] = [
  { id: 'me', src: mePhoto, ratio: 3 / 4, caption: 'hi, it’s me', meta: 'waterloo, on' },
  { id: 'sunset', src: sunset, ratio: 1049 / 1400, caption: 'cottage sunsets' },
  { id: 'portrait', src: portrait, ratio: 990 / 1486, caption: 'all smiles' },
  { id: 'city', src: city, ratio: 787 / 1400, caption: 'city days' },
  { id: 'boat', src: boat, ratio: 1400 / 787, caption: 'out on the boat' },
  { id: 'pasta', src: pasta, ratio: 1049 / 1400, caption: 'pasta night' },
  { id: 'forest', src: forest, ratio: 1049 / 1400, caption: 'into the trees' },
  { id: 'peace', src: peace, ratio: 1049 / 1400, caption: 'peace' },
  { id: 'lizard', src: lizard, ratio: 787 / 1400, caption: 'made a new friend' },
  { id: 'smores', src: smores, ratio: 1049 / 1400, caption: 's’mores by the fire' },
  { id: 'glass', src: glass, ratio: 1049 / 1400, caption: 'glass water' },
  { id: 'birthday', src: birthday, ratio: 1400 / 933, caption: 'birthday throwback' },
  { id: 'chairlift', src: chairlift, ratio: 1114 / 1486, caption: 'night riding in the snow' },
  { id: 'dusk', src: dusk, ratio: 1049 / 1400, caption: 'dusk by the water' },
  { id: 'rocks', src: rocks, ratio: 1114 / 1486, caption: 'out on the rocks' },
]
