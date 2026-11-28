import { PROFILE } from '../data/profile';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0B1020] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 sm:flex-row sm:items-center">
        <div>
          <div className="font-display text-sm font-semibold text-[#F8FAFC]">{PROFILE.name}</div>
          <div className="mt-0.5 text-xs text-[#A7B2C5]">
            AI/ML Engineer · Generative AI Developer — Building practical AI applications and
            automation solutions.
          </div>
        </div>
        <div className="text-xs text-[#A7B2C5]">
          © {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
