import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, ChevronRight, Clock3 } from "lucide-react";
import { useState } from "react";
import type { JourneyStage } from "../data/mock-data";
import { SectionCard } from "./section-card";

type JourneyFlowProps = {
  stages: JourneyStage[];
};

const taskStyles = {
  done: {
    badge: "border-emerald-400/20 bg-emerald-400/10 text-emerald-100",
    icon: <CheckCircle2 className="h-5 w-5" />,
  },
  next: {
    badge: "border-sky-400/20 bg-sky-400/10 text-sky-100",
    icon: <ArrowRight className="h-5 w-5" />,
  },
  upcoming: {
    badge: "border-white/10 bg-white/[0.04] text-slate-200",
    icon: <Clock3 className="h-5 w-5" />,
  },
};

export function JourneyFlow({ stages }: JourneyFlowProps) {
  const initialStage =
    stages.find((stage) => stage.id === "first-week") ?? stages[0]!;
  const [selectedStageId, setSelectedStageId] = useState(initialStage.id);
  const [expandedTaskId, setExpandedTaskId] = useState(
    initialStage.tasks[0]?.id ?? "",
  );

  const activeStage =
    stages.find((stage) => stage.id === selectedStageId) ?? stages[0]!;

  function handleStageSelect(stageId: string) {
    const stage = stages.find((item) => item.id === stageId);
    setSelectedStageId(stageId);
    setExpandedTaskId(stage?.tasks[0]?.id ?? "");
  }

  return (
    <SectionCard interactive={false}>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="eyebrow">Task And Journey Flow</p>
          <h2 className="section-title mt-3">
            Stage-based tasks with simple explanations and clear next steps
          </h2>
          <p className="section-subtitle mt-3 max-w-3xl">
            The system groups work by real student timing so the product feels
            like a guide, not a dumping ground for campus information.
          </p>
        </div>

        <div className="rounded-[22px] border border-white/10 bg-white/[0.04] px-4 py-3">
          <p className="text-xs uppercase tracking-[0.22em] text-slate-400">
            Active stage
          </p>
          <p className="mt-2 text-lg font-semibold text-white">
            {activeStage.title}
          </p>
        </div>
      </div>

      <div className="soft-scrollbar mt-6 flex gap-3 overflow-x-auto pb-1">
        {stages.map((stage) => {
          const isActive = stage.id === activeStage.id;

          return (
            <button
              className={`min-w-[170px] rounded-[22px] border px-4 py-3 text-left transition ${
                isActive
                  ? "border-sky-300/30 bg-sky-400/10 text-white"
                  : "border-white/10 bg-white/[0.04] text-slate-300 hover:border-white/15 hover:bg-white/[0.06]"
              }`}
              key={stage.id}
              onClick={() => handleStageSelect(stage.id)}
              type="button"
            >
              <p className="text-sm font-semibold">{stage.title}</p>
              <p className="mt-1 text-xs uppercase tracking-[0.18em] text-slate-400">
                {stage.window}
              </p>
              <div className="mt-3 h-1.5 rounded-full bg-white/10">
                <div
                  className="h-1.5 rounded-full bg-gradient-to-r from-sky-300 to-violet-400"
                  style={{ width: `${stage.progress}%` }}
                />
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-6 rounded-[26px] border border-white/10 bg-white/[0.04] p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h3 className="font-display text-2xl font-semibold tracking-[-0.05em] text-white">
              {activeStage.title}
            </h3>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-300">
              {activeStage.summary}
            </p>
          </div>
          <div className="rounded-full border border-white/10 bg-slate-950/50 px-4 py-2 text-sm text-slate-200">
            {activeStage.progress}% complete
          </div>
        </div>

        <div className="mt-5 space-y-3">
          {activeStage.tasks.map((task) => {
            const isExpanded = task.id === expandedTaskId;
            const style = taskStyles[task.status];

            return (
              <div
                className={`overflow-hidden rounded-[24px] border transition ${
                  isExpanded
                    ? "border-sky-300/20 bg-slate-950/55"
                    : "border-white/10 bg-white/[0.03] hover:border-white/15 hover:bg-white/[0.05]"
                }`}
                key={task.id}
              >
                <button
                  className="flex w-full items-start gap-4 p-4 text-left"
                  onClick={() =>
                    setExpandedTaskId((current) =>
                      current === task.id ? "" : task.id,
                    )
                  }
                  type="button"
                >
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border ${style.badge}`}
                  >
                    {style.icon}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="text-base font-semibold text-white">
                        {task.title}
                      </h4>
                      <span
                        className={`rounded-full border px-2.5 py-1 text-[11px] uppercase tracking-[0.18em] ${style.badge}`}
                      >
                        {task.urgency}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-6 text-slate-300">
                      {task.description}
                    </p>
                    <p className="mt-3 text-sm text-slate-400">{task.eta}</p>
                  </div>

                  <ChevronRight
                    className={`mt-1 h-5 w-5 shrink-0 text-slate-400 transition ${
                      isExpanded ? "rotate-90 text-white" : ""
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isExpanded ? (
                    <motion.div
                      animate={{ height: "auto", opacity: 1 }}
                      className="overflow-hidden"
                      exit={{ height: 0, opacity: 0 }}
                      initial={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                    >
                      <div className="border-t border-white/10 px-4 pb-4 pt-4">
                        <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_260px]">
                          <ol className="space-y-3">
                            {task.steps.map((step, index) => (
                              <li
                                className="flex gap-3 rounded-[18px] border border-white/10 bg-white/[0.04] p-3"
                                key={step}
                              >
                                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-sky-400/15 text-sm font-semibold text-sky-100">
                                  {index + 1}
                                </span>
                                <span className="text-sm leading-6 text-slate-300">
                                  {step}
                                </span>
                              </li>
                            ))}
                          </ol>

                          <div className="rounded-[22px] border border-white/10 bg-slate-950/50 p-4">
                            <p className="text-xs uppercase tracking-[0.22em] text-slate-400">
                              Why this matters
                            </p>
                            <p className="mt-3 text-sm leading-6 text-slate-300">
                              {task.note}
                            </p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </SectionCard>
  );
}
