import { PROJECTS } from '../data/projects';
import ProjectCard from './ProjectCard';

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
      <p className="font-mono text-xs uppercase tracking-widest text-[#35D0BA]">
        Featured Projects
      </p>
      <h2 className="mt-2 font-display text-2xl font-bold text-[#F8FAFC] sm:text-3xl">
        Projects &amp; Automation Systems
      </h2>
      <p className="mt-2 max-w-2xl text-sm text-[#A7B2C5] sm:text-base">
        Selected cloud, Python automation, API integration, and Generative AI work.
      </p>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {PROJECTS.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
