import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";
import ProjectRow from "./ProjectRow";
import { projects } from "../data/projects";

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="shell">
        <SectionHeader
          label="Projects"
          title="Featured"
          accent="projects"
          description="Full-stack side projects, built end to end. Open a case study for the details."
        />

        <div className="space-y-20 md:space-y-24">
          {projects.map((project, i) => (
            <Reveal key={project.id}>
              <ProjectRow project={project} flip={i % 2 === 1} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
