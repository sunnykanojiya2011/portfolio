import { EDUCATION, EXPERIENCE } from '../data/profile';

export default function Experience() {
  return (
    <section id="experience" className="border-y border-white/10 bg-[#111827] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-5">
        <p className="font-mono text-xs uppercase tracking-widest text-[#7C8CFF]">Experience</p>
        <h2 className="mt-2 font-display text-2xl font-bold text-[#F8FAFC] sm:text-3xl">
          Work History &amp; Education
        </h2>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {EXPERIENCE.map((item) => (
            <div
              key={item.role}
              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#151E30] p-6"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold text-[#F8FAFC]">{item.role}</h3>
                  <span className="font-mono text-xs text-[#35D0BA]">{item.dates}</span>
                </div>
                <p className="mt-1 text-xs font-medium text-[#A7B2C5]">{item.company}</p>

                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[#A7B2C5]">
                  {item.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#7C8CFF]" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 flex flex-wrap gap-2 border-t border-white/10 pt-4">
                {item.focus.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-white/10 bg-[#0B1020] px-2.5 py-1 font-mono text-[11px] text-[#A7B2C5]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-2xl border border-white/10 bg-[#151E30] p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-[#35D0BA]">Education</p>
              <h3 className="mt-1 font-display text-base font-semibold text-[#F8FAFC]">
                {EDUCATION.degree}
              </h3>
              <p className="mt-0.5 text-sm text-[#A7B2C5]">{EDUCATION.institution}</p>
            </div>
            <span className="font-mono text-xs text-[#A7B2C5]">{EDUCATION.dates}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
