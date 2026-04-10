import {
  GraduationCap,
  Landmark,
  ShieldCheck,
  Users,
} from "lucide-react";
import type { StatusIndicator } from "../data/mock-data";
import { SectionCard } from "./section-card";

type StatusBoardProps = {
  items: StatusIndicator[];
};

const toneClasses = {
  amber: "from-amber-300/80 to-orange-400/80",
  emerald: "from-emerald-300/80 to-emerald-500/80",
  sky: "from-sky-300/80 to-blue-500/80",
  violet: "from-violet-300/80 to-fuchsia-500/80",
};

const icons = {
  academics: GraduationCap,
  belonging: Users,
  immigration: ShieldCheck,
  "life-setup": Landmark,
};

export function StatusBoard({ items }: StatusBoardProps) {
  return (
    <SectionCard interactive={false}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="eyebrow">Readiness Pulse</p>
          <h2 className="section-title mt-3">
            Four lanes that shape how calm the semester feels
          </h2>
          <p className="section-subtitle mt-3 max-w-2xl">
            This keeps the platform focused on what matters now instead of
            showing every campus system at once.
          </p>
        </div>
        <div className="hidden rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-slate-300 sm:block">
          Updated moments ago
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {items.map((item) => {
          const Icon = icons[item.id as keyof typeof icons] ?? ShieldCheck;

          return (
            <div
              className="rounded-[24px] border border-white/10 bg-white/[0.04] p-4 transition hover:border-white/15 hover:bg-white/[0.06]"
              key={item.id}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/5 text-slate-100">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-400">{item.label}</p>
                    <h3 className="mt-1 text-lg font-semibold text-white">
                      {item.state}
                    </h3>
                  </div>
                </div>
                <span className="text-sm font-medium text-slate-300">
                  {item.progress}%
                </span>
              </div>

              <p className="mt-4 text-sm leading-6 text-slate-300">
                {item.detail}
              </p>

              <div className="mt-5 h-2 rounded-full bg-white/10">
                <div
                  className={`h-2 rounded-full bg-gradient-to-r ${toneClasses[item.tone]}`}
                  style={{ width: `${item.progress}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </SectionCard>
  );
}
