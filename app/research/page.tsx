import Link from "next/link";
import { getArticles } from "@/lib/content";

export const metadata = { title: "Research Articles", description: "Thirty-seven research articles by Dr. Md. Nurullah Al-Madani on education, Arabic, creed and society." };

export default async function ResearchPage() {
  const articles = await getArticles();
  return (
    <>
      <section className="page-hero pattern">
        <div className="wrap">
          <div className="crumbs"><Link href="/">Home</Link> / Research</div>
          <h1>Research Articles</h1>
          <p>{articles.length} articles in journals, magazines and BMTTI training manuals, besides many more in newspapers and periodicals.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="art-list reveal">
            {articles.map((a) => (
              <div className="art" key={a.no}>
                <span className="n">{String(a.no).padStart(2, "0")}</span>
                <div>
                  <h4>{a.title}</h4>
                  <p>{a.publishedIn.join(" · ")}</p>
                </div>
                <span className="tag">{a.topic}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
