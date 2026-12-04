import Link from "next/link";
import type { Book } from "@/content/types";
import BookCover from "./BookCover";

export default function BookCard({ book }: { book: Book }) {
  return (
    <Link href={`/books/${book.slug}/`} className="book-card">
      <BookCover book={book} />
      <h4>{book.title}</h4>
      <div className="meta">
        {book.publisher}
        {book.year ? ` · ${book.year}` : ""}
      </div>
      {book.volumes > 1 && <div className="vol">{book.volumes} volumes</div>}
    </Link>
  );
}
