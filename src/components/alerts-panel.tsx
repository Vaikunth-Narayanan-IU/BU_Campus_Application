import { BellRing, CheckCircle2, CircleAlert } from "lucide-react";
import type { SmartAlert } from "../data/mock-data";
import { SectionCard } from "./section-card";

type AlertsPanelProps = {
  alerts: SmartAlert[];
};

const alertStyles = {
  info: {
    border: "border-sky-400/20 bg-sky-400/10",
    icon: <BellRing className="h-5 w-5" />,
    text: "text-sky-100",
  },
  success: {
    border: "border-emerald-400/20 bg-emerald-400/10",
    icon: <CheckCircle2 className="h-5 w-5" />,
    text: "text-emerald-100",
  },
  warning: {
    border: "border-amber-400/20 bg-amber-400/10",
    icon: <CircleAlert className="h-5 w-5" />,
    text: "text-amber-100",
  },
};

export function AlertsPanel({ alerts }: AlertsPanelProps) {
  return (
    <SectionCard interactive={false}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="eyebrow">Smart Alerts</p>
          <h2 className="section-title mt-3">Helpful nudges that stay calm</h2>
          <p className="section-subtitle mt-3">
            Alerts are framed around action and timing, not panic.
          </p>
        </div>
        <div className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs uppercase tracking-[0.2em] text-slate-300">
          Sorted by impact
        </div>
      </div>

      <div className="mt-6 space-y-3">
        {alerts.map((alert) => {
          const style = alertStyles[alert.tone];

          return (
            <div
              className={`rounded-[22px] border p-4 ${style.border}`}
              key={alert.id}
            >
              <div className="flex items-start gap-3">
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-slate-950/35 ${style.text}`}
                >
                  {style.icon}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-sm font-semibold text-white">
                      {alert.title}
                    </h3>
                    <span
                      className={`text-xs uppercase tracking-[0.18em] ${style.text}`}
                    >
                      {alert.window}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-slate-300">
                    {alert.detail}
                  </p>
                  <p className={`mt-3 text-sm font-medium ${style.text}`}>
                    {alert.action}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </SectionCard>
  );
}
