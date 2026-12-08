import { currentlyReading as book } from '../data/reading'

export default function CurrentlyReading() {
  const pct = book.progress === undefined ? null : Math.max(0, Math.min(100, Math.round(book.progress)))
  const Wrap = book.link ? 'a' : 'div'

  return (
    <div className="card card-reading">
      <Wrap
        className="rd-row"
        {...(book.link ? { href: book.link, target: '_blank', rel: 'noreferrer' } : {})}
      >
        <div className="rd-book" aria-hidden="true">
          {book.cover
            ? <img src={book.cover} alt="" />
            : (
              <span className="rd-cover" style={{ background: book.color }}>
                <span className="rd-cover-title">{book.title}</span>
              </span>
            )}
        </div>

        <div className="rd-info">
          <p className="rd-kicker">currently reading</p>
          <p className="rd-title">{book.title}</p>
          <p className="rd-author">{book.author}</p>

          {pct !== null && (
          <div className="rd-progress">
            <div
              className="rd-bar"
              role="progressbar"
              aria-valuenow={pct}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={`${pct}% read`}
            >
              <div className="rd-bar-fill" style={{ width: `${pct}%` }} />
            </div>
            <span>{pct}%</span>
          </div>
          )}
        </div>
      </Wrap>
    </div>
  )
}
