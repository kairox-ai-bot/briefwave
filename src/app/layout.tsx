import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "BriefWave — Your World, In Audio",
  description:
    "Turn information overload into personalized AI audio briefings. Add your RSS feeds, Reddit, YouTube, newsletters — and listen to a daily podcast made just for you.",
  keywords: [
    "AI podcast",
    "audio briefing",
    "daily digest",
    "personalized news",
    "text to speech",
    "RSS to audio",
    "AI summary",
  ],
  openGraph: {
    title: "BriefWave — Your World, In Audio",
    description:
      "Turn information overload into personalized AI audio briefings. Listen on your commute, at the gym, or anywhere.",
    url: "https://briefwave.vercel.app",
    siteName: "BriefWave",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "BriefWave — Your World, In Audio",
    description:
      "Turn information overload into personalized AI audio briefings.",
  },
  robots: "index, follow",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
