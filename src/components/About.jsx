import { CheckCircle2 } from 'lucide-react';
import { ABOUT } from '../data/profile';

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="font-mono text-xs uppercase tracking-widest text-[#35D0BA]">About Me</p>
          <h2 className="mt-2 font-display text-2xl font-bold text-[#F8FAFC] sm:text-3xl">
            A little about my journey
          </h2>

          <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#A7B2C5] sm:text-base">
            {ABOUT.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#151E30] p-6 sm:p-7 lg:col-span-6">
          <h3 className="font-display text-lg font-semibold text-[#F8FAFC]">What I bring</h3>
          <ul className="mt-5 space-y-4">
            {ABOUT.highlights.map((item) => (
              <li key={item.title} className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#35D0BA]" />
                <p className="text-sm leading-relaxed text-[#A7B2C5]">
                  <strong className="font-semibold text-[#F8FAFC]">{item.title}:</strong>{' '}
                  {item.text}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
