import { motion } from "framer-motion";
import { ArrowRight, Clock3, Sparkles } from "lucide-react";
import type {
  SemesterTracker,
  StudentProfile,
  TodayPlan,
} from "../data/mock-data";
import { SectionCard } from "./section-card";

type TodayPlanPanelProps = {
  plan: TodayPlan;
  profile: StudentProfile;
  tracker: SemesterTracker;
};

export function TodayPlanPanel({
  plan,
  profile,
  tracker,
}: TodayPlanPanelProps) {
  const summaryCards = [
    {
      label: "Focus confidence",
      value: `${profile.confidenceScore}%`,
      detail: "Based on deadlines, progress, and friction points",
    },
    {
      label: "Active effort",
      value: plan.effort,
      detail: "Three short actions instead of a long to-do list",
    },
    {
      label: "Semester progress",
      value: `${tracker.completed}/${tracker.total}`,
      detail: "Core milestones already closed this semester",
    },
  ];

  return (
    <SectionCard className="overflow-hidden" interactive={false}>
      <div className="absolute -right-20 top-0 h-56 w-56 rounded-full bg-violet-500/20 blur-[120px]" />
      <div className="absolute left-10 top-12 h-36 w-36 rounded-full bg-sky-400/10 blur-[90px]" />

      <div className="grid gap-8 xl:grid-cols-[minmax(0,1.25fr)_minmax(320px,0.85fr)]">
        <div className="relative">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-sky-100">
            <Sparkles className="h-4 w-4" />
            Today&apos;s Plan
          </div>

          <h2 className="font-display mt-5 max-w-3xl text-4xl font-semibold leading-[1.02] tracking-[-0.06em] text-white sm:text-[3.1rem]">
            {plan.headline}
          </h2>

          <p className="mt-4 max-w-3xl text-base leading-7 text-slate-300 sm:text-[1.02rem]">
            {plan.context}
          </p>

          <div className="mt-5 flex flex-wrap gap-3 text-sm">
            <span className="rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-slate-100">
              {plan.focusWindow}
            </span>
            <span className="rounded-full border border-sky-400/20 bg-sky-400/10 px-4 py-2 text-sky-100">
              {profile.intake}
            </span>
            <span className="rounded-full border border-violet-400/20 bg-violet-400/10 px-4 py-2 text-violet-100">
              {profile.residence}
            </span>
          </div>

          <p className="mt-6 max-w-2xl text-sm leading-6 text-slate-400 sm:text-[0.95rem]">
            {plan.signal}
          </p>

          <div className="mt-8 grid gap-3 md:grid-cols-3">
            {summaryCards.map((card) => (
              <div
                className="rounded-[22px] border border-white/10 bg-white/[0.04] p-4"
                key={card.label}
              >
                <p className="text-xs uppercase tracking-[0.22em] text-slate-400">
                  {card.label}
                </p>
                <p className="mt-2 text-xl font-semibold text-white">
                  {card.value}
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-400">
                  {card.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative rounded-[26px] border border-white/10 bg-slate-950/50 p-5 sm:p-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="eyebrow">Action Queue</p>
              <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.05em] text-white">
                Highest leverage next
              </h3>
            </div>
            <div className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs uppercase tracking-[0.2em] text-slate-300">
              3 moves
            </div>
          </div>

          <div className="mt-5 space-y-3">
            {plan.actions.map((action, index) => (
              <motion.div
                className="group rounded-[22px] border border-white/10 bg-white/[0.04] p-4 transition hover:border-sky-300/20 hover:bg-white/[0.07]"
                initial={{ opacity: 0, y: 12 }}
                key={action.id}
                transition={{ delay: index * 0.08 }}
                whileHover={{ x: 4 }}
              >
                <div className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-300/20 to-violet-400/20 text-sm font-semibold text-sky-100">
                    {index + 1}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="text-base font-semibold text-white">
                        {action.title}
                      </h4>
                      <span className="rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-1 text-[11px] uppercase tracking-[0.18em] text-slate-300">
                        {action.owner}
                      </span>
                    </div>

                    <div className="mt-2 flex items-center gap-2 text-sm text-slate-400">
                      <Clock3 className="h-4 w-4" />
                      {action.slot}
                    </div>

                    <p className="mt-3 text-sm leading-6 text-slate-300">
                      {action.detail}
                    </p>

                    <div className="mt-4 flex items-center justify-between gap-3">
                      <span className="text-sm text-sky-100">{action.impact}</span>
                      <span className="inline-flex items-center gap-1 text-sm font-medium text-white transition group-hover:text-sky-100">
                        Open
                        <ArrowRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </SectionCard>
  );
}
