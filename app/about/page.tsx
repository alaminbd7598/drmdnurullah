import Link from "next/link";
import { getProfile, getCV } from "@/lib/content";

export const metadata = { title: "Biography", description: "Biography, education and career of Dr. Md. Nurullah Al-Madani, Vice Principal of BMTTI and graduate of the Islamic University of Madinah." };

export default async function AboutPage() {
  const profile = await getProfile();
  const cv = await getCV();
  return (
    <>
      <section className="page-hero pattern">
        <div className="wrap">
          <div className="crumbs"><Link href="/">Home</Link> / Biography</div>
          <div className="arabic" style={{ fontSize: 34, color: "var(--gold-2)" }}>{profile.arabicName}</div>
          <h1>Biography</h1>
          <p>{profile.summary}</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap about-grid">
          <div className="prose reveal">
            {profile.bio.map((p, i) => <p key={i}>{p}</p>)}
            <h3 className="h3" style={{ marginTop: 40 }}>Research Areas</h3>
            <div className="pill-list">{profile.researchAreas.map((a) => <span key={a}>{a}</span>)}</div>
            <h3 className="h3" style={{ marginTop: 40 }}>Languages</h3>
            <div className="pill-list">{profile.languages.map((a) => <span key={a}>{a}</span>)}</div>
          </div>
          <div className="reveal">
            <h3 className="h3">Education</h3>
            <div className="edu">
              {cv.education.map((e) => (
                <div className="edu-item" key={e.year + e.degree + e.subject}>
                  <div className="y">{e.year}</div>
                  <h4>{e.degree} · {e.subject}</h4>
                  <p>{e.institution}</p>
                  <span className="res">{e.result}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section paper">
        <div className="wrap">
          <div className="sec-head reveal"><div className="eyebrow center">Career</div><h2>Professional Journey</h2><div className="orn" /></div>
          <ol className="career reveal">
            {cv.experience.map((p, i) => (
              <li key={p.role + p.organisation} className={i === 0 ? "now" : ""}>
                <span className="dot" aria-hidden />
                <div>
                  {i === 0 && <span className="badge">Current</span>}
                  <h4>{p.role}</h4>
                  <p>{p.organisation}</p>
                  {p.place && <small>{p.place}</small>}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="sec-head reveal"><div className="eyebrow center">Service</div><h2>Leadership &amp; Honorary Positions</h2><div className="orn" /></div>
          <div className="two-col reveal">
            {[cv.leadership.slice(0, Math.ceil(cv.leadership.length / 2)), cv.leadership.slice(Math.ceil(cv.leadership.length / 2))].map((col, i) => (
              <div className="plist" key={i}>
                {col.map((p) => <div key={p.role + p.organisation}><b>{p.role}, {p.organisation}</b><span>{p.place}</span></div>)}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
