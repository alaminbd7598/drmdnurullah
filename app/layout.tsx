import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: { default: "Dr. Md. Nurullah Al-Madani · Islamic Scholar, Educationist & Author", template: "%s · Dr. Md. Nurullah" },
  description:
    "Official website of Dr. Md. Nurullah Al-Madani, Vice Principal of BMTTI, Ph.D. in Islamic Studies, graduate of the Islamic University of Madinah and author of 38 books.",
};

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
