import { SERVICES } from '../data/services';

export default function Services() {
  return (
    <section id="services" className="border-y border-white/10 bg-[#111827] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-5">
        <p className="font-mono text-xs uppercase tracking-widest text-[#7C8CFF]">Services</p>
        <h2 className="mt-2 font-display text-2xl font-bold text-[#F8FAFC] sm:text-3xl">
          How I Can Help Your Team
        </h2>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <div
              key={service.title}
              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#151E30] p-6 transition hover:-translate-y-0.5 hover:border-[#7C8CFF]/35"
            >
              <div>
                <h3 className="font-display text-lg font-semibold text-[#F8FAFC]">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A7B2C5]">
                  {service.description}
                </p>
              </div>

              <ul className="mt-5 space-y-1.5 border-t border-white/10 pt-4 text-xs text-[#A7B2C5]">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#35D0BA]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
