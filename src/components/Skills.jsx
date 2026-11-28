import { SKILL_GROUPS } from '../data/skills';

export default function Skills() {
  return (
    <section id="skills" className="border-y border-white/10 bg-[#111827] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-5">
        <p className="font-mono text-xs uppercase tracking-widest text-[#7C8CFF]">
          Technical Skills
        </p>
        <h2 className="mt-2 font-display text-2xl font-bold text-[#F8FAFC] sm:text-3xl">
          Tools &amp; Technologies
        </h2>

        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.title}
              className="rounded-2xl border border-white/10 bg-[#151E30] p-6"
            >
              <h3 className="font-display text-base font-semibold text-[#F8FAFC]">
                {group.title}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-white/10 bg-[#0B1020] px-3 py-1.5 font-mono text-xs text-[#A7B2C5]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
