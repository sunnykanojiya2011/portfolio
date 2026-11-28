import { useState } from 'react';
import { Check, Copy, Linkedin, Mail, MapPin } from 'lucide-react';
import { PROFILE } from '../data/profile';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures in restricted browser environments
    }
  };

  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
      <div className="rounded-2xl border border-white/10 bg-[#151E30] p-6 sm:p-10">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-[#35D0BA]">Contact</p>
          <h2 className="mt-2 font-display text-3xl font-bold text-[#F8FAFC] sm:text-4xl">
            Have an idea? Let&apos;s build it.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#A7B2C5] sm:text-base">
            Whether you need a RAG-powered assistant, a Generative AI application, Python
            automation, or help connecting APIs, I&apos;d be happy to discuss your project.
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-6 text-sm text-[#A7B2C5]">
          <span className="inline-flex items-center gap-2">
            <MapPin className="h-4 w-4 text-[#7C8CFF]" />
            {PROFILE.location}
          </span>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3.5">
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-2 rounded-lg bg-[#7C8CFF] px-5 py-2.5 text-sm font-semibold text-[#0B1020] transition hover:-translate-y-0.5 hover:bg-[#93A0FF]"
          >
            <Mail className="h-4 w-4" />
            Email Me
          </a>

          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#0B1020] px-4 py-2.5 text-sm font-medium text-[#F8FAFC] transition hover:-translate-y-0.5 hover:border-white/30"
          >
            <Linkedin className="h-4 w-4 text-[#7C8CFF]" />
            Connect on LinkedIn
          </a>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-3.5 py-2.5 font-mono text-xs text-[#A7B2C5] transition hover:border-white/25 hover:text-[#F8FAFC]"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#35D0BA]" />
                Copied {PROFILE.email}
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                {PROFILE.email}
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
