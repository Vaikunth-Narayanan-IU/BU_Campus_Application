import { ArrowRight, CheckCircle2, LoaderCircle } from "lucide-react";
import type { SemesterTracker } from "../data/mock-data";
import { SectionCard } from "./section-card";

type OnboardingTimelineProps = {
  tracker: SemesterTracker;
};

const milestoneStyles = {
  current: "border-sky-400/20 bg-sky-400/10 text-sky-100",
  done: "border-emerald-400/20 bg-emerald-400/10 text-emerald-100",
  next: "border-white/10 bg-white/[0.04] text-slate-200",
};

export function OnboardingTimeline({ tracker }: OnboardingTimelineProps) {
  return (
    <SectionCard interactive={false}>
      <p className="eyebrow">First Semester Tracker</p>
      <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="section-title">
            A guided timeline instead of a stressful checklist dump
          </h2>
          <p className="section-subtitle mt-3 max-w-2xl">{tracker.summary}</p>
        </div>

        <div className="rounded-[22px] border border-white/10 bg-white/[0.05] px-4 py-3">
          <p className="text-xs uppercase tracking-[0.22em] text-slate-400">
            Overall completion
          </p>
          <p className="mt-2 text-2xl font-semibold text-white">
            {tracker.progress}%
          </p>
        </div>
      </div>

      <div className="mt-6 h-2 rounded-full bg-white/10">
        <div
          className="h-2 rounded-full bg-gradient-to-r from-sky-300 via-sky-400 to-violet-500"
          style={{ width: `${tracker.progress}%` }}
        />
      </div>

      <div className="mt-6 space-y-4">
        {tracker.milestones.map((milestone, index) => {
          const icon =
            milestone.status === "done" ? (
              <CheckCircle2 className="h-5 w-5" />
            ) : milestone.status === "current" ? (
              <LoaderCircle className="h-5 w-5 animate-spin" />
            ) : (
              <ArrowRight className="h-5 w-5" />
            );

          return (
            <div className="flex gap-4" key={milestone.id}>
              <div className="relative flex w-10 flex-col items-center">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-2xl border ${milestoneStyles[milestone.status]}`}
                >
                  {icon}
                </div>
                {index !== tracker.milestones.length - 1 ? (
                  <div className="mt-2 h-full w-px bg-white/10" />
                ) : null}
              </div>

              <div className="min-w-0 flex-1 rounded-[22px] border border-white/10 bg-white/[0.04] p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="text-base font-semibold text-white">
                    {milestone.title}
                  </h3>
                  <span className="text-sm text-slate-300">{milestone.due}</span>
                </div>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  {milestone.detail}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </SectionCard>
  );
}
