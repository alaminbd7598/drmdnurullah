"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links = [
  { href: "/about/", label: "Biography" },
  { href: "/books/", label: "Books" },
  { href: "/research/", label: "Research" },
  { href: "/training/", label: "Training" },
  { href: "/contact/", label: "Contact" },
];

export default function Header() {
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [path]);

  return (
    <header className={`header${scrolled || open ? " scrolled" : ""}`}>
      <div className="wrap">
        <Link href="/" className="brand" aria-label="Home">
          <span className="brand-mark"><span>ن</span></span>
          <span>
            <span className="brand-name">Dr. Md. <em>Nurullah</em></span>
            <span className="brand-sub">Islamic Scholar · Author</span>
          </span>
        </Link>
        <nav className={`nav${open ? " open" : ""}`}>
          {links.map((l) => (
            <Link key={l.href} href={l.href} className={path?.startsWith(l.href) ? "active" : ""}>
              {l.label}
            </Link>
          ))}
        </nav>
        <Link href="/contact/" className="header-cta">Invite to Speak</Link>
        <button className="menu-btn" aria-label="Menu" onClick={() => setOpen(!open)}>
          <span /><span /><span />
        </button>
      </div>
    </header>
  );
}
