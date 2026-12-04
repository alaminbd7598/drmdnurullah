import Link from "next/link";
import { getProfile } from "@/lib/content";

export const metadata = { title: "Contact" };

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
          <div className="reveal">
            <div className="c-card"><i>✉</i><div><small>Email</small><b><a href={`mailto:${profile.email}`}>{profile.email}</a></b></div></div>
            <div className="c-card"><i>⌂</i><div><small>Office</small><b>BMTTI, Board Bazar, Gazipur</b><span style={{ color: "var(--muted)", fontSize: 14 }}>Directorate of Madrasah Education</span></div></div>
            <div className="c-card"><i>f</i><div><small>Facebook</small><b>{profile.facebook.label}</b></div></div>
            <div className="c-card"><i>✦</i><div><small>Languages</small><b>{profile.languages.join(" · ")}</b></div></div>
          </div>
          {/* The form is a front-end placeholder; it will send through the backend once that is set up. */}
          <form className="form reveal" action={`mailto:${profile.email}`} method="post" encType="text/plain">
            <div className="row">
              <div><label>Name</label><input name="name" required /></div>
              <div><label>Email</label><input name="email" type="email" required /></div>
            </div>
            <label>Subject</label>
            <select name="subject" defaultValue="Lecture or speaking invitation">
              <option>Lecture or speaking invitation</option>
              <option>Teacher training</option>
              <option>Books</option>
              <option>Other</option>
            </select>
            <label>Message</label>
            <textarea name="message" rows={6} required />
            <button className="btn btn-dark" type="submit">Send message <span className="arrow">→</span></button>
          </form>
        </div>
      </section>
    </>
  );
}
