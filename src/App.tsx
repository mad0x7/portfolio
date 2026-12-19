import { useMemo } from "react";
import { Layout } from "./components/Layout/Layout";
import { NavRail } from "./components/Layout/NavRail";
import { MainContent } from "./components/Layout/MainContent";
import { FlowField } from "./components/background/FlowField";
import { Home } from "./components/Home/Home";
import { Projects } from "./components/Projects/Projects";
import { Skills } from "./components/Skills/Skills";
import { About } from "./components/About/About";
import { Quote } from "./components/Quote/Quote";
import { Footer } from "./components/Footer/Footer";
import { useActiveSection } from "./hooks/useActiveSection";
import { SECTIONS, type SectionId } from "./lib/sections";

const SECTION_IDS = SECTIONS.map((section) => section.id) as SectionId[];

export default function App() {
  const ids = useMemo(() => SECTION_IDS, []);
  const active = useActiveSection(ids);

  return (
    <>
      <FlowField />
      <Layout nav={<NavRail active={active} />}>
        <MainContent>
          <Home />
          <Projects />
          <Skills />
          <About />
          <Quote />
          <Footer />
        </MainContent>
      </Layout>
    </>
  );
}
