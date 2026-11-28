import { WORK_PROCESS } from '../data/profile';

export default function WorkProcess() {
  return (
    <section id="process" className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-[#35D0BA]">How I Work</p>
          <h2 className="mt-2 font-display text-2xl font-bold text-[#F8FAFC] sm:text-3xl">
            Simple, Clear Delivery Process
          </h2>
        </div>
        <p className="text-sm text-[#A7B2C5]">
          Clear communication and agreed scope are part of every project.
        </p>
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {WORK_PROCESS.map((item) => (
          <div
            key={item.step}
            className="rounded-2xl border border-white/10 bg-[#151E30] p-5"
          >
            <span className="font-mono text-xs font-semibold text-[#7C8CFF]">{item.step}</span>
            <h3 className="mt-2 font-display text-lg font-semibold text-[#F8FAFC]">{item.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#A7B2C5]">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
