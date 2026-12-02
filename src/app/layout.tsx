import type { Metadata } from "next";
import { content } from "@/lib/content";
import "./globals.css";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl || 'http://localhost:3000'),
  title: 'AHM AHAA DIGI WORKS | Social, Influencers, Websites & SEO',
  description: 'A little unexpected. A lot unforgettable. AHM AHAA DIGI WORKS brings social media marketing, influencer marketing, website development and SEO together for your brand’s next aha moment.',
  openGraph: { title: 'AHM AHAA! | Digital ideas that make you feel.', description: 'Social media. Websites. SEO. Independent minds, unlimited possibilities.', type: 'website', locale: 'en_IN', siteName: content.name, images: [{ url: "/assets/social.png", width: 1200, height: 630, alt: "AHM AHAA DIGI WORKS — Social. Web. Search." }] },
  twitter: { card: 'summary_large_image' },
  ...(siteUrl ? { alternates: { canonical: siteUrl } } : {}),
};
export default function RootLayout({children}:Readonly<{children: React.ReactNode}>){
  const schema = {'@context':'https://schema.org','@type':'Organization',address:{'@type':'PostalAddress',addressLocality:content.city,addressRegion:'Karnataka',addressCountry:'IN'},name:content.name,telephone:content.phone,sameAs:[content.instagram],...(siteUrl?{url:siteUrl}:{}),...(content.email?{email:content.email}:{})};
  return <html lang="en"><body><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}}/>{children}</body></html>;
}
