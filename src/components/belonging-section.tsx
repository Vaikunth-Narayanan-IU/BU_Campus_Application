import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { BelongingRecommendation } from "../data/mock-data";
import { SectionCard } from "./section-card";

type BelongingSectionProps = {
  recommendations: BelongingRecommendation[];
};

export function BelongingSection({
  recommendations,
}: BelongingSectionProps) {
  return (
    <SectionCard interactive={false}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="eyebrow">Belonging And Social</p>
          <h2 className="section-title mt-3">
            Recommendations that feel relevant, not random
          </h2>
          <p className="section-subtitle mt-3 max-w-2xl">
            Each card explains why it is a fit so the student can act with
            confidence instead of second-guessing every invitation.
          </p>
        </div>

        <div className="hidden rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-slate-300 lg:block">
          Based on program + stage
        </div>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {recommendations.map((item, index) => (
          <motion.article
            className="group rounded-[24px] border border-white/10 bg-white/[0.04] p-5 transition hover:border-violet-300/20 hover:bg-white/[0.06]"
            initial={{ opacity: 0, y: 14 }}
            key={item.id}
            transition={{ delay: index * 0.06 }}
            whileHover={{ y: -4 }}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm text-slate-400">{item.category}</p>
                <h3 className="mt-2 text-xl font-semibold text-white">
                  {item.title}
                </h3>
              </div>
              <ArrowUpRight className="h-5 w-5 text-slate-500 transition group-hover:text-white" />
            </div>

            <p className="mt-4 text-sm leading-6 text-slate-300">
              {item.reason}
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {item.tags.map((tag) => (
                <span
                  className="rounded-full border border-white/10 bg-slate-950/45 px-3 py-1.5 text-xs uppercase tracking-[0.18em] text-slate-300"
                  key={tag}
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="rounded-[18px] border border-white/10 bg-white/[0.04] p-3">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                  Timing
                </p>
                <p className="mt-2 text-sm text-white">{item.time}</p>
              </div>
              <div className="rounded-[18px] border border-white/10 bg-white/[0.04] p-3">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                  Vibe
                </p>
                <p className="mt-2 text-sm text-white">{item.vibe}</p>
              </div>
            </div>

            <p className="mt-4 text-sm text-slate-400">{item.members}</p>
          </motion.article>
        ))}
      </div>

      <div className="mt-6 rounded-[24px] border border-violet-300/15 bg-violet-400/10 p-4 text-sm text-violet-50">
        Belonging recipe: one recurring room, one practical peer connection, and
        one soft social routine outside class.
      </div>
    </SectionCard>
  );
}
