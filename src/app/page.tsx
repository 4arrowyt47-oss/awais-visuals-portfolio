import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { About } from "@/components/sections/About";
import { AICreativeLab } from "@/components/sections/AICreativeLab";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Portfolio } from "@/components/sections/Portfolio";
import { Services } from "@/components/sections/Services";
import { Showreel } from "@/components/sections/Showreel";
import { Tools } from "@/components/sections/Tools";
import { WhyWorkWithMe } from "@/components/sections/WhyWorkWithMe";
import { Workflow } from "@/components/sections/Workflow";
import { siteConfig } from "@/data/site-config";
import { resolveMedia } from "@/lib/media";
import { isExternalUrl } from "@/lib/utils";

export default function HomePage() {
  const portrait = resolveMedia(siteConfig.media.portrait);
  const reelSrc = resolveMedia(siteConfig.media.showreel);
  const reelPoster = resolveMedia(siteConfig.media.showreelPoster);
  const sameAs = Object.values(siteConfig.social).filter(isExternalUrl);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${siteConfig.url}/#person`,
        name: siteConfig.name,
        jobTitle: "Video Editor & AI Video Creator",
        url: siteConfig.url,
        brand: { "@id": `${siteConfig.url}/#brand` },
        worksFor: { "@type": "Organization", name: siteConfig.company },
        knowsAbout: ["Video editing", "AI video creation", "Motion graphics", "Color grading", "Sound design"],
        ...(sameAs.length ? { sameAs } : {}),
        ...(siteConfig.email ? { email: `mailto:${siteConfig.email}` } : {}),
      },
      {
        "@type": "Brand",
        "@id": `${siteConfig.url}/#brand`,
        name: siteConfig.brand,
        url: siteConfig.url,
        description: siteConfig.seo.description,
      },
      ...(reelSrc
        ? [
            {
              "@type": "VideoObject",
              name: `${siteConfig.brand} — Showreel`,
              description: `The ${siteConfig.brand} showreel: video editing and AI-assisted video creation.`,
              contentUrl: new URL(reelSrc, siteConfig.url).toString(),
              ...(reelPoster ? { thumbnailUrl: new URL(reelPoster, siteConfig.url).toString() } : {}),
              duration: "PT28S",
              uploadDate: "2026-10-29",
              creator: { "@id": `${siteConfig.url}/#person` },
            },
          ]
        : []),
    ],
  };

  return (
    <>
      <Navbar />
      <main id="main">
        <Hero portrait={portrait} reel={reelSrc ? { src: reelSrc, poster: reelPoster } : undefined} />
        <About />
        <Services />
        <Portfolio />
        <Showreel />
        <Workflow />
        <Tools />
        <Experience />
        <AICreativeLab />
        <WhyWorkWithMe />
        <Contact />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
