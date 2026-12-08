/**
 * The book shown in the "currently reading" card in the left column.
 * `cover` is optional: import an image (e.g. from components/images/reading/) and set it here.
 * Without one, a painted-looking cover is drawn in `color`.
 * `progress` is how far through you are, 0–100.
 */
export interface Book {
  title: string
  author: string
  progress: number
  cover?: string
  color: string
  link?: string   // e.g. a Goodreads page
}

export const currentlyReading: Book = {
  title: 'Book title',
  author: 'Author',
  progress: 40,
  color: '#8a6030',
}
