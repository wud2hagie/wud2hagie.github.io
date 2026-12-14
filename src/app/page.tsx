import { Navbar } from "@/components/site-navbar";
import { ReadingProgress } from "@/components/micro/read-progress";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { NowPage } from "@/components/sections/now";
import { Research } from "@/components/sections/research";
import { Teaching } from "@/components/sections/teaching";
import { Projects } from "@/components/sections/projects";
import { Seminars } from "@/components/sections/seminars";
import { Blog } from "@/components/sections/blog";
import { Uses } from "@/components/sections/uses";
import { Gallery } from "@/components/sections/gallery";
import { SocialLinks } from "@/components/sections/social-links";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/sections/footer";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <ReadingProgress />
      <Navbar />
      <main id="main-content" className="flex-1">
        <Hero />
        <About />
        <NowPage />
        <Research />
        <Teaching />
        <Projects />
        <Seminars />
        <Blog />
        <Uses />
        <Gallery />
        <SocialLinks />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
