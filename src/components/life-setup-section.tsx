import { AnimatePresence, motion } from "framer-motion";
import { HeartPulse, Landmark, MapPin } from "lucide-react";
import { useState } from "react";
import type { LifeSetupTrack } from "../data/mock-data";
import { SectionCard } from "./section-card";

type LifeSetupSectionProps = {
  tracks: LifeSetupTrack[];
};

const trackIcons = {
  heart: HeartPulse,
  map: MapPin,
  wallet: Landmark,
};

export function LifeSetupSection({ tracks }: LifeSetupSectionProps) {
  const [activeTrackId, setActiveTrackId] = useState(tracks[0]?.id ?? "");
  const activeTrack =
    tracks.find((track) => track.id === activeTrackId) ?? tracks[0]!;
  const Icon = trackIcons[activeTrack.icon];

  return (
    <SectionCard interactive={false}>
      <p className="eyebrow">Life Setup</p>
      <h2 className="section-title mt-3">
        Guided flows for the systems students usually find confusing
      </h2>
      <p className="section-subtitle mt-3 max-w-2xl">
        These are designed like product journeys, not information pages, so the
        next move is always obvious.
      </p>

      <div className="mt-6 grid gap-4 xl:grid-cols-[220px_minmax(0,1fr)]">
        <div className="soft-scrollbar flex gap-3 overflow-x-auto pb-1 xl:flex-col">
          {tracks.map((track) => {
            const isActive = track.id === activeTrack.id;

            return (
              <button
                className={`min-w-[180px] rounded-[22px] border px-4 py-3 text-left transition ${
                  isActive
                    ? "border-sky-300/30 bg-sky-400/10 text-white"
                    : "border-white/10 bg-white/[0.04] text-slate-300 hover:border-white/15 hover:bg-white/[0.06]"
                }`}
                key={track.id}
                onClick={() => setActiveTrackId(track.id)}
                type="button"
              >
                <p className="text-sm font-semibold">{track.title}</p>
                <p className="mt-1 text-xs uppercase tracking-[0.18em] text-slate-400">
                  {track.status}
                </p>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            className="rounded-[26px] border border-white/10 bg-white/[0.04] p-5"
            initial={{ opacity: 0, y: 12 }}
            key={activeTrack.id}
            transition={{ duration: 0.28, ease: "easeOut" }}
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-[18px] bg-gradient-to-br from-sky-300/20 to-violet-400/20 text-sky-100">
                  <Icon className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-display text-2xl font-semibold tracking-[-0.05em] text-white">
                    {activeTrack.title}
                  </h3>
                  <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-300">
                    {activeTrack.description}
                  </p>
                </div>
              </div>

              <div className="rounded-[20px] border border-white/10 bg-slate-950/50 px-4 py-3 text-sm text-slate-200">
                {activeTrack.estimate}
              </div>
            </div>

            <div className="mt-6 grid gap-4 2xl:grid-cols-[minmax(0,1fr)_260px]">
              <ol className="space-y-3">
                {activeTrack.steps.map((step, index) => (
                  <li
                    className="flex gap-3 rounded-[18px] border border-white/10 bg-slate-950/40 p-4"
                    key={step}
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sky-400/15 text-sm font-semibold text-sky-100">
                      {index + 1}
                    </span>
                    <span className="text-sm leading-6 text-slate-300">
                      {step}
                    </span>
                  </li>
                ))}
              </ol>

              <div className="rounded-[22px] border border-white/10 bg-slate-950/55 p-4">
                <p className="text-xs uppercase tracking-[0.22em] text-slate-400">
                  Best moment
                </p>
                <p className="mt-3 text-sm text-white">{activeTrack.bestMoment}</p>

                <p className="mt-5 text-xs uppercase tracking-[0.22em] text-slate-400">
                  Outcomes
                </p>
                <ul className="mt-3 space-y-3">
                  {activeTrack.outcomes.map((outcome) => (
                    <li
                      className="rounded-[16px] border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-slate-300"
                      key={outcome}
                    >
                      {outcome}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </SectionCard>
  );
}
