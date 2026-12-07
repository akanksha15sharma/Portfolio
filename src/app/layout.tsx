import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { portfolio } from "@/data/portfolio";
import { themeBootstrap } from "@/lib/theme";
import "./globals.css";

const geist = localFont({
  src: "../../public/fonts/geist-latin.woff2",
  display: "swap",
  variable: "--font-geist",
});
const mono = localFont({
  src: "../../public/fonts/geist-mono-latin.woff2",
  display: "swap",
  variable: "--font-geist-mono",
});
const title = "Akanksha Sharma | Frontend Developer";
const description =
  "Frontend developer building thoughtful React, Next.js, and TypeScript applications. Explore FlowCraft, TaskFlow, Occasio, and Job Portal by Akanksha Sharma.";

export const metadata: Metadata = {
  title,
  description,
  metadataBase: new URL(portfolio.siteUrl),
  alternates: { canonical: "/" },
  applicationName: "Akanksha Sharma Portfolio",
  authors: [{ name: portfolio.name, url: portfolio.siteUrl }],
  openGraph: {
    title,
    description,
    type: "website",
    locale: "en_IN",
    siteName: "Akanksha Sharma · Frontend Developer",
    images: [
      {
        url: "/images/akanksha-social-preview.png",
        type: "image/png",
        width: 1200,
        height: 630,
        alt: "Akanksha Sharma, Frontend Developer — React, Next.js, TypeScript. Featured work: FlowCraft, TaskFlow, Occasio, and Job Portal.",
      },
    ],
    url: portfolio.siteUrl,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [
      {
        url: "/images/akanksha-social-preview.png",
        alt: "Akanksha Sharma — Frontend Developer portfolio",
      },
    ],
  },
  robots: { index: true, follow: true },
};
export const viewport: Viewport = { themeColor: "#0b0e0c" };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootstrap }} />
      </head>
      <body>
        <noscript>
          <style>{`@media(max-width:760px){.header{position:relative}.nav{height:auto;min-height:74px;flex-wrap:wrap;padding-block:15px}.menu-toggle{display:none}.nav-links{position:static;display:flex;flex-direction:row;flex-wrap:wrap;padding:0;border:0;box-shadow:none;width:100%}.nav-links>a{padding:8px}.nav-links .nav-resume{margin:0}.hero{padding-top:50px}}`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
