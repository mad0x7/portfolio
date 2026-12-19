import { Container } from "../ui/Container";
import { PixelBanner } from "./PixelBanner";
import { ASCIIName } from "./ASCIIName";
import { Introduction } from "./Introduction";
import { FeaturedProjects } from "./FeaturedProjects";
import { CurrentlyExploring } from "./CurrentlyExploring";

/**
 * Hero section. The banner is a short header strip; all hero content starts
 * below it, never on top of it.
 */
export function Home() {
  return (
    <section id="home" className="relative scroll-mt-0">
      <PixelBanner />

      <Container className="relative pt-2 pb-16">
        <ASCIIName />
        <Introduction />
        <FeaturedProjects />
        <CurrentlyExploring />
      </Container>
    </section>
  );
}
