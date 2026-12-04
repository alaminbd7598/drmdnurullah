import Link from "next/link";
import { getBooks, bookCategories, totalVolumes } from "@/lib/content";
import BookBrowser from "@/components/BookBrowser";

export const metadata = { title: "Books", description: "All 38 books by Dr. Md. Nurullah Al-Madani: national madrasah textbooks, university course books and works on Arabic, Fiqh and Hadith." };

export default async function BooksPage() {
  const books = await getBooks();
  return (
    <>
      <section className="page-hero pattern">
        <div className="wrap">
          <div className="crumbs"><Link href="/">Home</Link> / Books</div>
          <h1>The Library of Works</h1>
          <p>
            {totalVolumes(books)} books across {books.length} titles: national madrasah textbooks, Bangladesh Open University
            course books, dictionaries, and works on Hadith and Islamic life.
          </p>
        </div>
      </section>
      <section className="section books-page">
        <div className="wrap">
          <BookBrowser books={books} categories={bookCategories} />
        </div>
      </section>
    </>
  );
}
