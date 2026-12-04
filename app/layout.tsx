import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";

const description =
  "Official website of Dr. Md. Nurullah Al-Madani, Vice Principal of BMTTI, Ph.D. in Islamic Studies, graduate of the Islamic University of Madinah and author of 38 books.";

export const metadata: Metadata = {
  metadataBase: new URL("https://drmdnurullah.com"),
  title: { default: "Dr. Md. Nurullah Al-Madani · Islamic Scholar, Educationist & Author", template: "%s · Dr. Md. Nurullah" },
  description,
  openGraph: {
    type: "website",
    siteName: "Dr. Md. Nurullah Al-Madani",
    title: "Dr. Md. Nurullah Al-Madani · Islamic Scholar, Educationist & Author",
    description,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Dr. Md. Nurullah Al-Madani" }],
  },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
};

export const viewport = { themeColor: "#0b1726" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <Reveal />
      </body>
    </html>
  );
}
