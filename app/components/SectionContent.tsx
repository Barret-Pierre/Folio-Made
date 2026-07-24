import { Section } from "../data/sections";
import TestSection from "../sections/TestSection";

export default function SectionContent({ section }: { section: Section }) {
  switch (section.id) {
    case "about":
      return <TestSection />;
    case "projects":
      return <TestSection />;
    case "skills":
      return <TestSection />;
    case "experience":
      return <TestSection />;
    case "contact":
      return <TestSection />;
  }
}
