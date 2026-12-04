import Link from "next/link";
import { profile } from "@/content/profile";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <div className="f-brand"><Logo size={64} /><div className="brand-name" style={{ color: "#fff" }}>Dr. Md. <em>Nurullah</em></div></div>
            <div className="f-ar">{profile.arabicName}</div>
            <p style={{ maxWidth: 340 }}>{profile.title}. Ph.D. in Islamic Studies, graduate of the Islamic University of Madinah.</p>
          </div>
          <div>
            <h5>Explore</h5>
            <ul>
              <li><Link href="/about/">Biography</Link></li>
              <li><Link href="/books/">Books</Link></li>
              <li><Link href="/research/">Research Articles</Link></li>
              <li><Link href="/training/">Training &amp; Experience</Link></li>
            </ul>
          </div>
          <div>
            <h5>Areas</h5>
            <ul>
              {profile.researchAreas.slice(0, 5).map((a) => <li key={a}>{a}</li>)}
            </ul>
          </div>
          <div>
            <h5>Contact</h5>
            <ul>
              <li><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
              <li>{profile.location}</li>
              <li>Facebook: {profile.facebook.label}</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Dr. Md. Nurullah. All rights reserved.</span>
          <span>Languages: {profile.languages.join(" · ")}</span>
        </div>
      </div>
    </footer>
  );
}
