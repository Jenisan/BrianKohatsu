import type { Metadata } from "next";
import Link from "next/link";
import { Analytics } from "@vercel/analytics/next";
import "@fontsource/barlow/latin-400.css";
import "@fontsource/barlow/latin-500.css";
import "@fontsource/barlow/latin-600.css";
import "@fontsource/barlow/latin-700.css";
import "@fontsource/barlow-condensed/latin-700.css";
import "@fontsource/barlow-condensed/latin-800.css";
import "./globals.css";
import { Header } from "@/components/Header";
import { PoweredBy } from "@/components/PoweredBy";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  // Until launch the share picture has to load from the Vercel address
  metadataBase: new URL(site.live ? site.url : "https://briankohatsu.vercel.app"),
  title: { default: site.title, template: "%s | Brian Kohatsu" },
  description: site.description,
  openGraph: { type: "website", siteName: site.name, images: [{ url: "/share.jpg", width: 1200, height: 630, alt: "Brian Kohatsu on stage" }] },
  twitter: { card: "summary_large_image" },
  robots: site.live ? undefined : { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        {!site.live && (
          <div className="note">
            <p>Design preview, not the live site.</p>
          </div>
        )}
        <Header />
        <main id="main">{children}</main>
        <footer>
          <div className="in">
            <span className="name">Brian Kohatsu</span>
            <Link href="/press">Press kit</Link>
            <Link href="/clients">Clients</Link>
            <a href={site.gigtools.fans}>Fan club</a>
            <a href={site.social.youtube}>YouTube</a>
            <a href={site.social.facebook}>Facebook</a>
            <a href={site.social.x}>X</a>
            <a href={site.social.linkedin}>LinkedIn</a>
            <a href={site.links.collective}>Clean Comedy Collective</a>
          </div>
          <PoweredBy />
        </footer>
        <Analytics />
      </body>
    </html>
  );
}
