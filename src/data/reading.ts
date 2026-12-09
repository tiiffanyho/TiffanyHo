/**
 * The book on my bookshelf (the bookshelf on the desk opens it).
 * `cover` is optional: import an image (e.g. from components/images/reading/) and set it here.
 * Without one, a painted-looking cover is drawn in `color`.
 * `progress` is how far through you are, 0–100 (leave it out to hide the bar).
 */
import outliersCover from '../components/images/reading/outliers.avif'

export interface Book {
  title: string
  author: string
  progress?: number
  cover?: string
  color: string
  link?: string   // e.g. a Goodreads page
}

export const currentlyReading: Book = {
  title: 'Outliers',
  author: 'Malcolm Gladwell',
  cover: outliersCover,
  color: '#e14444',
}
