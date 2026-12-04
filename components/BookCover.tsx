import type { Book } from "@/content/types";

function Ornament() {
  return (
    <svg className="c-orn" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden>
      <path d="M50 4l13.5 32.5L96 50 63.5 63.5 50 96 36.5 63.5 4 50l32.5-13.5z" />
      <rect x="25" y="25" width="50" height="50" transform="rotate(45 50 50)" />
      <circle cx="50" cy="50" r="12" />
      <circle cx="50" cy="50" r="3" fill="currentColor" />
    </svg>
  );
}

/** Shows the real cover photo when one exists, otherwise a designed cover. */
export default function BookCover({ book, showAuthor = true }: { book: Book; showAuthor?: boolean }) {
  if (book.coverImage) {
    return (
      <div className="cover has-img">
        <img src={book.coverImage} alt={book.title} />
      </div>
    );
  }
  return (
    <div className={`cover t-${book.coverTheme}`} role="img" aria-label={book.title}>
      <div className="frame" />
      {book.arabicTitle ? <div className="c-ar">{book.arabicTitle}</div> : <Ornament />}
      <div>
        <div className="c-title">{book.title}</div>
        {book.subtitle && <div className="c-sub">{book.subtitle}</div>}
      </div>
      <div className="c-author">{showAuthor ? "Dr. Md. Nurullah" : book.publisher}</div>
    </div>
  );
}
