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
const title = "Akanksha Sharma — Developer & Problem Solver";
const description =
  "Thoughtful interfaces, considered engineering. Explore FlowCraft, TaskFlow, Occasio, and Job Portal — selected projects by Akanksha Sharma.";

export const metadata: Metadata = {
  title,
  description,
  ...(portfolio.siteUrl
    ? {
        metadataBase: new URL(portfolio.siteUrl),
        alternates: { canonical: "/" },
      }
    : {}),
  openGraph: {
    title,
    description,
    type: "website",
    locale: "en_IN",
    images: portfolio.siteUrl
      ? [
          {
            url: "/images/social-preview.png",
            width: 1200,
            height: 630,
            alt: "Akanksha Sharma — thoughtful interfaces, considered engineering",
          },
        ]
      : [],
    ...(portfolio.siteUrl ? { url: portfolio.siteUrl } : {}),
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: portfolio.siteUrl ? ["/images/social-preview.png"] : [],
  },
  robots: { index: true, follow: true },
  icons: { icon: "/icon.svg" },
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
