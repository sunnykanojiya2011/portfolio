import { ArrowRight } from 'lucide-react';
import { PROFILE } from '../data/profile';

const FLOW_BLOCKS = [
  { label: 'Python', role: 'Core logic & scripting' },
  { label: 'LLM', role: 'Reasoning & generation' },
  { label: 'RAG', role: 'Grounded knowledge search' },
  { label: 'API', role: 'System integration' },
  { label: 'Automation', role: 'End-to-end workflows' },
];

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden border-b border-white/10">
      {/* Subtle restrained blue/purple glow behind hero */}
      <div className="pointer-events-none absolute -top-28 left-1/3 h-80 w-80 rounded-full bg-[#7C8CFF]/12 blur-[110px]" />

      <div className="relative mx-auto grid max-w-6xl gap-12 px-5 py-20 lg:grid-cols-12 lg:items-center lg:py-24">
        <div className="lg:col-span-7">
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-[#35D0BA]">
            {PROFILE.eyebrow}
          </p>

          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-[#F8FAFC] sm:text-5xl sm:leading-[1.12]">
            {PROFILE.headline}
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#A7B2C5] sm:text-lg">
            {PROFILE.subheadline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-[#7C8CFF] px-5 py-2.5 text-sm font-semibold text-[#0B1020] transition hover:-translate-y-0.5 hover:bg-[#93A0FF]"
            >
              Explore My Work
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              className="rounded-lg border border-white/15 bg-[#151E30] px-5 py-2.5 text-sm font-medium text-[#F8FAFC] transition hover:-translate-y-0.5 hover:border-white/30"
            >
              Let&apos;s Talk
            </a>
          </div>

          <p className="mt-8 font-mono text-xs text-[#A7B2C5]">{PROFILE.supportingLine}</p>
        </div>

        {/* Clean static developer-style connected blocks */}
        <div className="lg:col-span-5">
          <div
            aria-label="Decorative architecture overview showing Python, LLM, RAG, API, and Automation"
            className="rounded-2xl border border-white/10 bg-[#151E30] p-6 shadow-xl shadow-black/25"
          >
            <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
              <span className="font-mono text-xs text-[#A7B2C5]">stack-overview</span>
              <span className="font-mono text-[11px] text-[#35D0BA]">End-to-End Flow</span>
            </div>

            <div className="space-y-2.5">
              {FLOW_BLOCKS.map((block, index) => (
                <div key={block.label} className="flex items-center gap-3">
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-white/10 bg-[#0B1020] font-mono text-[11px] text-[#7C8CFF]">
                    0{index + 1}
                  </div>
                  <div className="flex flex-1 items-center justify-between rounded-xl border border-white/10 bg-[#111827] px-4 py-2.5">
                    <span className="font-mono text-sm font-medium text-[#F8FAFC]">
                      {block.label}
                    </span>
                    <span className="text-xs text-[#A7B2C5]">{block.role}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
