import { ExternalLink } from 'lucide-react';

export default function ProjectCard({ project }) {
  const isConcept = project.status !== 'Completed';

  return (
    <article className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#151E30] p-6 transition hover:-translate-y-0.5 hover:border-[#7C8CFF]/40">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-xs text-[#35D0BA]">{project.category}</span>
          {isConcept && (
            <span className="rounded-md border border-amber-400/30 bg-amber-400/10 px-2 py-0.5 font-mono text-[11px] text-amber-300">
              {project.status}
            </span>
          )}
        </div>

        <h3 className="mt-3 font-display text-xl font-bold text-[#F8FAFC]">{project.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-[#A7B2C5]">{project.overview}</p>

        <ul className="mt-4 space-y-1.5 text-sm text-[#A7B2C5]">
          {project.highlights.map((item) => (
            <li key={item} className="flex items-start gap-2">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#7C8CFF]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 border-t border-white/10 pt-4">
        <div className="flex flex-wrap gap-1.5">
          {project.tech.map((item) => (
            <span
              key={item}
              className="rounded-md border border-white/10 bg-[#0B1020] px-2.5 py-1 font-mono text-[11px] text-[#A7B2C5]"
            >
              {item}
            </span>
          ))}
        </div>

        {project.demoUrl && (
          <div className="mt-4 flex flex-wrap gap-4 text-xs font-medium">
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-[#7C8CFF] hover:text-[#F8FAFC]"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Live Demo
            </a>
          </div>
        )}
      </div>
    </article>
  );
}
