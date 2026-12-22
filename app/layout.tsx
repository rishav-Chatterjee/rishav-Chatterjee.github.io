import type { ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import { Schibsted_Grotesk, Shantell_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SITE_URL, profile, skills } from "@/lib/resume";
import "./globals.css";

const schibsted = Schibsted_Grotesk({
  subsets: ["latin"],
  variable: "--font-schibsted",
});
const shantell = Shantell_Sans({
  subsets: ["latin"],
  variable: "--font-shantell",
});

const title = "Rishav Chatterjee | Full-Stack Engineer (React, Next.js, Node.js)";
const description =
  "Full-stack engineer with 7 years of experience building production React, Next.js, and Node.js applications, specializing in real-time collaboration tools and web performance.";
const image = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "Rishav Chatterjee, full-stack engineer for real-time web apps",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  authors: [{ name: profile.name, url: SITE_URL }],
  creator: profile.name,
  robots: "index, follow",
  alternates: { canonical: "/" },
  icons: { icon: "/icon.svg", apple: "/apple-icon.png" },
  openGraph: {
    title,
    description,
    url: "/",
    siteName: profile.name,
    images: [image],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [image],
  },
};

export const viewport: Viewport = { themeColor: "#2342d9" };

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  url: SITE_URL,
  sameAs: [profile.linkedin, profile.github, profile.x],
  knowsAbout: skills.flatMap((s) => s.items),
};

// Runs before first paint so returning dark-mode visitors never see a flash.
const themeScript = `try{var t=localStorage.getItem("theme");if(t==="dark"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")}catch(e){}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${schibsted.variable} ${shantell.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="font-sans antialiased">
        {children}
        {/* The analytics endpoint only exists on Vercel, not GitHub Pages. */}
        {process.env.VERCEL && <Analytics />}
      </body>
    </html>
  );
}
