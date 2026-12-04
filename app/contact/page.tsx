import Link from "next/link";
import { getProfile } from "@/lib/content";
import CopyEmail from "@/components/CopyEmail";

export const metadata = { title: "Contact", description: "Invite Dr. Md. Nurullah Al-Madani for lectures, teacher training, curriculum consultation or Shariah advisory." };

const topics = [
  { t: "Lectures & speaking", d: "Seminars, conferences, Jumu'ah khutbah and public lectures." },
  { t: "Teacher training", d: "Pedagogy, Arabic teaching method and madrasah curriculum." },
  { t: "Shariah advisory", d: "Islamic banking, finance and institutional guidance." },
  { t: "Books & publications", d: "Textbooks, course books and enquiries about the works." },
];

export default async function ContactPage() {
  const profile = await getProfile();
  return (
    <>
      <section className="page-hero pattern">
        <div className="wrap">
          <div className="crumbs"><Link href="/">Home</Link> / Contact</div>
          <h1>Get in Touch</h1>
          <p>For lectures, teacher training, curriculum consultation, Shariah advisory or enquiries about the books.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap contact-grid">
          <div className="mail-card reveal">
            <div className="eyebrow">Write by email</div>
            <a className="mail-addr" href={`mailto:${profile.email}`}>{profile.email}</a>
            <p>Please mention the topic, date and venue in your message. Emails are read personally and answered as soon as possible.</p>
            <div className="hero-btns">
              <a href={`mailto:${profile.email}`} className="btn btn-gold">Write an email <span className="arrow">→</span></a>
              <CopyEmail email={profile.email} />
            </div>
            <div className="topics">
              {topics.map((x) => <div key={x.t}><b>{x.t}</b><span>{x.d}</span></div>)}
            </div>
          </div>
          <div className="reveal">
            <div className="c-card"><i>⌂</i><div><small>Office</small><b>BMTTI, Board Bazar, Gazipur</b><span>Bangladesh Madrasah Teachers&apos; Training Institute, Directorate of Madrasah Education</span></div></div>
            <div className="c-card"><i>f</i><div><small>Facebook</small>{profile.facebook.url ? <b><a href={profile.facebook.url} target="_blank" rel="noopener noreferrer">{profile.facebook.label}</a></b> : <b>{profile.facebook.label}</b>}</div></div>
            <div className="c-card"><i>✦</i><div><small>Languages</small><b>{profile.languages.join(" · ")}</b></div></div>
            <div className="c-card"><i>◷</i><div><small>Location</small><b>{profile.location}</b></div></div>
          </div>
        </div>
      </section>
    </>
  );
}
