import { SiteNav, StickyCta } from "@/components/site-nav";
import { Hero } from "@/components/hero";
import { Statement } from "@/components/statement";
import { Story } from "@/components/story";
import { CardWall } from "@/components/card-wall";
import { DevShowcase } from "@/components/dev-showcase";
import { SiteFooter } from "@/components/site-footer";

export default function Home() {
  return (
    <div className="dk-page">
      <SiteNav />
      <main id="main">
        <Hero />
        <Statement />
        <section
          id="library"
          className="dk-story"
          aria-label="About the library"
        >
          <Story />
        </section>
        <CardWall />
        <DevShowcase />
      </main>
      <SiteFooter />
      <StickyCta />
    </div>
  );
}
