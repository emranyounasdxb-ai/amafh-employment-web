import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { MotionExperience } from "@/components/motion-experience";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});
export const metadata: Metadata = {
  metadataBase: new URL(process.env.APP_URL || "http://localhost:3000"),
  title: {
    default: "UAE Jobs & Recruitment | AMAFH Employment",
    template: "%s | AMAFH Employment",
  },
  description:
    "Find UAE jobs with AMAFH Employment. Apply online and follow your applications. Businesses can register and send hiring requests.",
  openGraph: {
    type: "website",
    siteName: "AMAFH Employment",
    locale: "en_AE",
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image" },
  robots: process.env.APP_URL?.startsWith("https://amafhemployment.ae")
    ? { index: true, follow: true }
    : { index: false, follow: false },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={manrope.variable}>
      <body>
        <Header />
        <MotionExperience />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
