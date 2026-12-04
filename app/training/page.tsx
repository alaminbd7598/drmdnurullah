import Link from "next/link";
import { getTrainings, getCV } from "@/lib/content";

export const metadata = { title: "Training & Experience", description: "International and national training, conferences and professional experience of Dr. Md. Nurullah Al-Madani." };

export default async function TrainingPage() {
  const trainings = await getTrainings();
  const cv = await getCV();
  const intl = trainings.filter((t) => t.international);
  const national = trainings.filter((t) => !t.international);
  return (
    <>
      <section className="page-hero pattern">
        <div className="wrap">
          <div className="crumbs"><Link href="/">Home</Link> / Training &amp; Experience</div>
          <h1>Training &amp; Experience</h1>
          <p>Professional service, committee work and training at home and abroad, from Madinah to Tunisia, Iran, India, Singapore and Indonesia.</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap two-col">
          <div className="reveal">
            <h3 className="h3">Professional Experience</h3>
            <div className="plist">
              {cv.experience.map((p) => <div key={p.role + p.organisation}><b>{p.role}</b><span>{p.organisation}{p.place ? `, ${p.place}` : ""}</span></div>)}
            </div>
          </div>
          <div className="reveal">
            <h3 className="h3">Committees</h3>
            <div className="plist">{cv.committees.map((c) => <div key={c}><b style={{ fontWeight: 500 }}>{c}</b></div>)}</div>
            <h3 className="h3" style={{ marginTop: 44 }}>Expert &amp; Master Trainer</h3>
            <div className="plist">{cv.expertRoles.map((c) => <div key={c}><b style={{ fontWeight: 500 }}>{c}</b></div>)}</div>
          </div>
        </div>
      </section>

      <section className="section paper">
        <div className="wrap">
          <div className="sec-head reveal"><div className="eyebrow center">International Exposure</div><h2>Training &amp; Conferences Abroad</h2><div className="orn" /></div>
          <div className="cards-3 reveal">
            {intl.map((t) => (
              <div className="tcard" key={t.title}>
                <div className="y">{t.year}</div>
                <span className="place">{t.place}</span>
                <h4>{t.title}</h4>
                <p>{t.organiser} · {t.date}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="sec-head reveal"><div className="eyebrow center">In Bangladesh</div><h2>National Training</h2><div className="orn" /></div>
          <div className="art-list reveal">
            {national.map((t) => (
              <div className="art" key={t.title}>
                <span className="n">{t.year}</span>
                <div><h4>{t.title}</h4><p>{t.organiser}{t.place ? `, ${t.place}` : ""} · {t.date}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
