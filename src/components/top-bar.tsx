import { motion } from "framer-motion";
import { Compass, ShieldCheck, Sparkles } from "lucide-react";
import type { StudentProfile } from "../data/mock-data";

type TopBarProps = {
  alertCount: number;
  profile: StudentProfile;
};

const navItems = [
  { label: "Dashboard", href: "#dashboard" },
  { label: "Journey", href: "#journey" },
  { label: "AI Companion", href: "#assistant" },
  { label: "Belonging", href: "#belonging" },
  { label: "Life Setup", href: "#life-setup" },
];

export function TopBar({ alertCount, profile }: TopBarProps) {
  return (
    <header className="space-y-4">
      <motion.div
        animate={{ opacity: 1, y: 0 }}
        className="glass-card rounded-[28px] px-5 py-4 sm:px-6"
        initial={{ opacity: 0, y: 16 }}
        transition={{ duration: 0.4 }}
      >
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-[18px] bg-gradient-to-br from-sky-300 via-sky-400 to-violet-500 shadow-[0_18px_50px_rgba(96,165,250,0.35)]">
              <Compass className="h-6 w-6 text-slate-950" />
            </div>

            <div>
              <p className="eyebrow">BU Compass Global</p>
              <h1 className="font-display mt-1 text-[1.3rem] font-semibold tracking-[-0.04em] text-white sm:text-[1.6rem]">
                AI first-semester companion for international students
              </h1>
              <p className="mt-1 text-sm text-slate-300 sm:text-[0.95rem]">
                Decision support for immigration, academics, life setup, and
                belonging in one calm interface.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200">
              {profile.name} · {profile.program} · {profile.rhythm}
            </div>
            <div className="rounded-full border border-sky-400/20 bg-sky-400/10 px-4 py-2 text-sm text-sky-100">
              {alertCount} calm nudges active
            </div>
          </div>
        </div>
      </motion.div>

      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <nav className="soft-scrollbar flex gap-2 overflow-x-auto pb-1">
          {navItems.map((item) => (
            <a
              className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-sky-300/30 hover:bg-sky-300/10 hover:text-white"
              href={item.href}
              key={item.label}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex flex-wrap gap-2">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2 text-sm text-emerald-100">
            <ShieldCheck className="h-4 w-4" />
            Immigration context already synced
          </div>
          <div className="inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-400/10 px-4 py-2 text-sm text-violet-100">
            <Sparkles className="h-4 w-4" />
            Focus score {profile.confidenceScore}%
          </div>
        </div>
      </div>
    </header>
  );
}
