import Link from "next/link";
import { getProfile, getFeaturedBooks, getBooks, getTrainings, getArticles, bookCategories, totalVolumes } from "@/lib/content";
import BookCard from "@/components/BookCard";
import BookCover from "@/components/BookCover";
import Portrait from "@/components/Portrait";
import CountUp from "@/components/CountUp";

export default async function Home() {
  const profile = await getProfile();
  const featuredAll = await getFeaturedBooks();
  const spotlight = featuredAll.find((b) => b.slug === "islamic-law-and-law-science") ?? featuredAll[0];
  const featured = featuredAll.filter((b) => b.slug !== spotlight?.slug).slice(0, 5);
  const books = await getBooks();
  const trainings = (await getTrainings()).filter((t) => t.international).slice(0, 3);
  const articles = (await getArticles()).filter((a) => [1, 4, 10, 23].includes(a.no));

  return (
    <>
      {/* HERO */}
      <section className="hero pattern">
        <div className="hero-glow" aria-hidden />
        <div className="wrap">
          <div>
            <div className="hero-ar arabic reveal">{profile.arabicName}</div>
            <div className="eyebrow reveal">{profile.tagline}</div>
            <h1 className="reveal">
              Dr. Md. Nurullah <br />
              <span className="gold">Al-Madani</span>
            </h1>
            <p className="hero-lead reveal">
              Vice Principal of the Bangladesh Madrasah Teachers&apos; Training Institute and Ph.D. in Islamic Studies, a graduate of
              the Islamic University of Madinah, devoted to training the teachers who shape Bangladesh&apos;s madrasah education.
            </p>
            <div className="hero-btns reveal">
              <Link href="/books/" className="btn btn-gold">Explore the Books <span className="arrow">→</span></Link>
              <Link href="/about/" className="btn btn-line">Read Biography</Link>
            </div>
            <div className="hero-chips reveal">
              {profile.highlights.map((h) => <span key={h} className="chip">{h}</span>)}
            </div>
          </div>
          <div className="portrait reveal">
            <div className="arch">
              <div className="arch-img"><Portrait src={profile.portrait} alt={profile.fullName} /></div>
            </div>
            <div className="float-card one floaty"><b><CountUp value="38" /></b><small>Published books</small></div>
            <div className="float-card two floaty delay">
              <span className="seal">✦</span>
              <span><strong>Ph.D. Islamic Studies</strong><span>Islamic University of Madinah</span></span>
            </div>
          </div>
        </div>
        <a href="#about" className="scroll-cue" aria-label="Scroll to biography"><span /></a>
      </section>

      {/* STATS */}
      <div className="stats">
        <div className="wrap stats-grid reveal">
          {profile.stats.map((s) => (
            <div className="stat" key={s.label}><b><CountUp value={s.value} /></b><span>{s.label}</span></div>
          ))}
        </div>
      </div>

      {/* ABOUT */}
      <section className="section" id="about">
        <div className="wrap">
          <div className="sec-head reveal">
            <div className="eyebrow center">Biography</div>
            <h2>A Life in Service of Knowledge</h2>
            <div className="orn" />
          </div>
          <div className="about-grid">
            <div className="reveal">
              <p className="lede">Over two decades of preparing the teachers who shape madrasah education in Bangladesh.</p>
              <div className="prose">
                {profile.bio.slice(0, 2).map((p, i) => <p key={i}>{p}</p>)}
              </div>
              <Link href="/about/" className="btn btn-outline" style={{ marginTop: 10 }}>Full Biography <span className="arrow">→</span></Link>
            </div>
            <div className="creds reveal">
              <div className="cred"><i>✦</i><div><b>Ph.D. in Islamic Studies</b><span>National University, 2012</span></div></div>
              <div className="cred"><i>✦</i><div><b>B.A. (Hons) Islamic Law</b><span>Islamic University of Madinah, KSA</span></div></div>
              <div className="cred"><i>✦</i><div><b>Vice Principal, BMTTI</b><span>Directorate of Madrasah Education, Ministry of Education</span></div></div>
              <div className="cred"><i>✦</i><div><b>Member, Shariah Advisory Board</b><span>Islami Bank Bangladesh PLC</span></div></div>
              <div className="cred"><i>✦</i><div><b>Chairman</b><span>Nibras Foundation Bangladesh</span></div></div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED BOOK */}
      {spotlight && (
        <section className="section paper spotlight">
          <div className="wrap spot-grid">
            <div className="spot-stage reveal">
              <div className="book3d"><BookCover book={spotlight} /></div>
            </div>
            <div className="reveal">
              <div className="eyebrow">Featured Book</div>
              <h2 className="spot-title">{spotlight.title}</h2>
              <div className="spot-meta">{spotlight.publisher}{spotlight.year ? ` · ${spotlight.year}` : ""}</div>
              <p className="spot-desc">{spotlight.description}</p>
              <div className="spot-facts">
                <div><small>Category</small><b>{spotlight.category}</b></div>
                <div><small>Readers</small><b>{spotlight.level ?? "General readers"}</b></div>
              </div>
              <div className="hero-btns">
                <Link href={`/books/${spotlight.slug}/`} className="btn btn-dark">View the book <span className="arrow">→</span></Link>
                <Link href="/books/" className="btn btn-outline">All publications</Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* BOOKS */}
      <section className="section dark pattern">
        <div className="wrap">
          <div className="sec-head reveal">
            <div className="eyebrow center">Publications</div>
            <h2>The Library of Works</h2>
            <p>National madrasah textbooks, university course books, and works on Arabic, Fiqh and Hadith.</p>
            <div className="orn" />
          </div>
          <div className="shelf reveal">
            {featured.map((b) => <BookCard key={b.slug} book={b} />)}
          </div>
          <div className="cats reveal">
            {bookCategories.map((c) => {
              const list = books.filter((b) => b.category === c);
              return (
                <Link key={c} href={`/books/?category=${encodeURIComponent(c)}`} className="cat">
                  <b>{totalVolumes(list)}</b>
                  <span>{c}</span>
                </Link>
              );
            })}
          </div>
          <div className="center reveal" style={{ marginTop: 56 }}>
            <Link href="/books/" className="btn btn-gold">View all 38 books <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>

      {/* RESEARCH */}
      <section className="section paper">
        <div className="wrap">
          <div className="sec-head left reveal">
            <div>
              <div className="eyebrow">Research</div>
              <h2>Selected Articles</h2>
            </div>
            <p>Thirty-seven research articles in journals, magazines and training manuals, on education, Arabic, creed and society.</p>
          </div>
          <div className="art-list reveal">
            {articles.map((a) => (
              <div className="art" key={a.no}>
                <span className="n">{String(a.no).padStart(2, "0")}</span>
                <div><h4>{a.title}</h4><p>{a.publishedIn[0]}</p></div>
                <span className="tag">{a.topic}</span>
              </div>
            ))}
          </div>
          <div className="reveal" style={{ marginTop: 40 }}>
            <Link href="/research/" className="btn btn-outline">All 37 articles <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>

      {/* TRAINING */}
      <section className="section">
        <div className="wrap">
          <div className="sec-head reveal">
            <div className="eyebrow center">International Exposure</div>
            <h2>Training &amp; Conferences</h2>
            <div className="orn" />
          </div>
          <div className="cards-3 reveal">
            {trainings.map((t) => (
              <div className="tcard" key={t.title}>
                <div className="y">{t.year}</div>
                <span className="place">{t.place}</span>
                <h4>{t.title}</h4>
                <p>{t.organiser}</p>
              </div>
            ))}
          </div>
          <div className="center reveal" style={{ marginTop: 48 }}>
            <Link href="/training/" className="btn btn-outline">Training &amp; Experience <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>

      {/* MEDIA */}
      <div className="marquee" aria-label="Television appearances">
        <div className="marquee-track">
          {[...profile.media, ...profile.media].map((m, i) => <span key={i}>{m}</span>)}
        </div>
      </div>

      {/* CTA */}
      <section className="cta-band pattern">
        <div className="wrap">
          <div>
            <h3>Invite Dr. Nurullah to speak or train.</h3>
            <p>Lectures, teacher training, curriculum consultation and Shariah advisory.</p>
          </div>
          <Link href="/contact/" className="btn btn-gold">Get in touch <span className="arrow">→</span></Link>
        </div>
      </section>
    </>
  );
}
