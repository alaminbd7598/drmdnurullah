import Link from "next/link";
import { notFound } from "next/navigation";
import { getBooks, getBook, getRelatedBooks } from "@/lib/content";
import BookCover from "@/components/BookCover";
import BookCard from "@/components/BookCard";

export async function generateStaticParams() {
  return (await getBooks()).map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const book = await getBook((await params).slug);
  return book ? { title: book.title, description: book.description } : { title: "Book" };
}

export default async function BookPage({ params }: { params: Promise<{ slug: string }> }) {
  const book = await getBook((await params).slug);
  if (!book) notFound();
  const related = await getRelatedBooks(book, 5);

  const specs = [
    { k: "Publisher", v: book.publisher },
    ...(book.year ? [{ k: "Year", v: String(book.year) }] : []),
    { k: "Volumes", v: String(book.volumes) },
    { k: "Category", v: book.category },
    { k: "Level", v: book.level ?? "General readers" },
    { k: "Author", v: "Dr. Md. Nurullah" },
  ];

  return (
    <>
      <section className="page-hero pattern" style={{ paddingBottom: 60 }}>
        <div className="wrap">
          <div className="crumbs"><Link href="/">Home</Link> / <Link href="/books/">Books</Link> / {book.title}</div>
        </div>
      </section>
      <section className="section">
        <div className="wrap book-detail">
          <div className="stage reveal"><div className="book3d"><BookCover book={book} /></div></div>
          <div className="reveal">
            {book.arabicTitle && <div className="bar">{book.arabicTitle}</div>}
            <h1>{book.title}</h1>
            {book.subtitle && <div className="bsub">{book.subtitle}</div>}
            <div className="spec">
              {specs.map((s) => <div key={s.k}><small>{s.k}</small><b>{s.v}</b></div>)}
            </div>
            <p className="desc">{book.description}</p>
            <div className="samples">
              <h3>Look inside</h3>
              <div className="sample-grid">
                {(book.sampleImages?.length ? book.sampleImages : [null, null, null]).map((src, i) =>
                  src ? (
                    <img key={i} src={src} alt={`${book.title} sample page ${i + 1}`} className="sample" />
                  ) : (
                    <div className="sample" key={i}>
                      <div className="ln h" />
                      {Array.from({ length: 12 }).map((_, j) => <div key={j} className={`ln${j % 4 === 3 ? " s" : ""}`} />)}
                      {i === 1 && <div className="lock">Sample pages coming soon</div>}
                    </div>
                  )
                )}
              </div>
            </div>
            <div style={{ display: "flex", gap: 14, marginTop: 40, flexWrap: "wrap" }}>
              <Link href="/contact/" className="btn btn-dark">Enquire about this book <span className="arrow">→</span></Link>
              <Link href="/books/" className="btn btn-outline">All books</Link>
            </div>
          </div>
        </div>
      </section>
      <section className="section dark pattern">
        <div className="wrap">
          <div className="sec-head reveal"><div className="eyebrow center">Continue Reading</div><h2>More from the Library</h2><div className="orn" /></div>
          <div className="shelf reveal">{related.map((b) => <BookCard key={b.slug} book={b} />)}</div>
        </div>
      </section>
    </>
  );
}
