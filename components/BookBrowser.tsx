"use client";

import { useEffect, useMemo, useState } from "react";
import type { Book, BookCategory } from "@/content/types";
import BookCard from "./BookCard";

export default function BookBrowser({ books, categories }: { books: Book[]; categories: BookCategory[] }) {
  const [cat, setCat] = useState<string>("All");
  const [q, setQ] = useState("");

  useEffect(() => {
    const c = new URLSearchParams(window.location.search).get("category");
    if (c && categories.includes(c as BookCategory)) setCat(c);
  }, [categories]);

  const vol = (list: Book[]) => list.reduce((n, b) => n + b.volumes, 0);

  const shown = useMemo(() => {
    const s = q.trim().toLowerCase();
    return books.filter(
      (b) =>
        (cat === "All" || b.category === cat) &&
        (!s || [b.title, b.subtitle, b.publisher, b.arabicTitle, b.category].join(" ").toLowerCase().includes(s))
    );
  }, [books, cat, q]);

  return (
    <>
      <div className="toolbar">
        <div className="filters">
          <button className={cat === "All" ? "on" : ""} onClick={() => setCat("All")}>
            All <small>{vol(books)}</small>
          </button>
          {categories.map((c) => (
            <button key={c} className={cat === c ? "on" : ""} onClick={() => setCat(c)}>
              {c} <small>{vol(books.filter((b) => b.category === c))}</small>
            </button>
          ))}
        </div>
        <label className="search">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
          <input placeholder="Search by title or publisher…" value={q} onChange={(e) => setQ(e.target.value)} />
        </label>
      </div>
      {shown.length ? (
        <div className="book-grid">
          {shown.map((b) => <BookCard key={b.slug} book={b} />)}
        </div>
      ) : (
        <p className="empty">No books match your search.</p>
      )}
    </>
  );
}
