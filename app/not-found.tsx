import Link from "next/link";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="page-hero pattern nf">
      <div className="wrap">
        <div className="arabic nf-ar">الصفحة غير موجودة</div>
        <h1>Page not found</h1>
        <p>The page you were looking for may have moved. You can return to the home page or browse the books.</p>
        <div className="hero-btns" style={{ marginTop: 34 }}>
          <Link href="/" className="btn btn-gold">Back to home <span className="arrow">→</span></Link>
          <Link href="/books/" className="btn btn-line">Browse the books</Link>
        </div>
      </div>
    </section>
  );
}
