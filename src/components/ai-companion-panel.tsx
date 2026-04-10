import { AnimatePresence, motion } from "framer-motion";
import {
  BookOpen,
  Bot,
  Briefcase,
  CalendarDays,
  HeartPulse,
  LoaderCircle,
  MapPin,
  ShieldCheck,
  Sparkles,
  Users,
  Wallet,
} from "lucide-react";
import { useEffect, useState } from "react";
import type { CompanionPrompt, StudentProfile } from "../data/mock-data";
import { SectionCard } from "./section-card";

type AICompanionPanelProps = {
  profile: StudentProfile;
  prompts: CompanionPrompt[];
};

const actionIcons = {
  book: BookOpen,
  briefcase: Briefcase,
  calendar: CalendarDays,
  heart: HeartPulse,
  map: MapPin,
  shield: ShieldCheck,
  users: Users,
  wallet: Wallet,
};

export function AICompanionPanel({
  profile,
  prompts,
}: AICompanionPanelProps) {
  const [selectedPromptId, setSelectedPromptId] = useState(prompts[0]?.id ?? "");
  const [pendingPromptId, setPendingPromptId] = useState<string | null>(null);

  const activePrompt =
    prompts.find((prompt) => prompt.id === selectedPromptId) ?? prompts[0]!;

  useEffect(() => {
    if (!pendingPromptId) {
      return undefined;
    }

    const timer = window.setTimeout(() => {
      setSelectedPromptId(pendingPromptId);
      setPendingPromptId(null);
    }, 650);

    return () => {
      window.clearTimeout(timer);
    };
  }, [pendingPromptId]);

  function handlePromptSelect(promptId: string) {
    if (promptId === selectedPromptId || promptId === pendingPromptId) {
      return;
    }

    setPendingPromptId(promptId);
  }

  return (
    <SectionCard interactive={false}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-sky-100">
            <Bot className="h-4 w-4" />
            AI Companion
          </div>
          <h2 className="section-title mt-4">
            Structured guidance, not a generic chatbot thread
          </h2>
          <p className="section-subtitle mt-3">
            Responses are shaped as cards, actions, and links so students can
            move forward immediately.
          </p>
        </div>
        <div className="hidden rounded-full border border-violet-400/20 bg-violet-400/10 px-4 py-2 text-sm text-violet-100 lg:block">
          Action-first mode
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-sm text-slate-200">
          {profile.program}
        </span>
        <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-sm text-slate-200">
          {profile.country}
        </span>
        <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-sm text-slate-200">
          {profile.rhythm}
        </span>
      </div>

      <div className="mt-5 space-y-2">
        {prompts.map((prompt) => {
          const isActive = prompt.id === activePrompt.id && !pendingPromptId;
          const isPending = prompt.id === pendingPromptId;

          return (
            <button
              className={`w-full rounded-[22px] border px-4 py-3 text-left transition ${
                isActive
                  ? "border-sky-300/30 bg-sky-400/10 text-white"
                  : "border-white/10 bg-white/[0.04] text-slate-300 hover:border-white/15 hover:bg-white/[0.06]"
              }`}
              key={prompt.id}
              onClick={() => handlePromptSelect(prompt.id)}
              type="button"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="font-medium">{prompt.label}</span>
                {isPending ? (
                  <LoaderCircle className="h-4 w-4 animate-spin text-sky-100" />
                ) : (
                  <Sparkles className="h-4 w-4 text-slate-400" />
                )}
              </div>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                {prompt.hint}
              </p>
            </button>
          );
        })}
      </div>

      <div className="mt-5 rounded-[26px] border border-white/10 bg-slate-950/55 p-4 sm:p-5">
        <AnimatePresence mode="wait">
          {pendingPromptId ? (
            <motion.div
              animate={{ opacity: 1 }}
              className="space-y-4"
              exit={{ opacity: 0 }}
              initial={{ opacity: 0 }}
              key="loading"
            >
              <div className="flex items-center gap-3 text-sm text-sky-100">
                <LoaderCircle className="h-4 w-4 animate-spin" />
                Building the next recommendation set
              </div>
              <div className="space-y-3 animate-pulse">
                <div className="h-4 w-2/3 rounded-full bg-white/10" />
                <div className="h-4 w-full rounded-full bg-white/10" />
                <div className="h-4 w-5/6 rounded-full bg-white/10" />
                <div className="grid gap-3">
                  <div className="h-24 rounded-[18px] bg-white/10" />
                  <div className="h-24 rounded-[18px] bg-white/10" />
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              animate={{ opacity: 1, y: 0 }}
              className="space-y-5"
              initial={{ opacity: 0, y: 10 }}
              key={activePrompt.id}
            >
              <div>
                <p className="eyebrow">Compass Response</p>
                <h3 className="mt-3 font-display text-2xl font-semibold tracking-[-0.05em] text-white">
                  {activePrompt.response.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">
                  {activePrompt.response.summary}
                </p>
                <div className="mt-4 rounded-[18px] border border-violet-400/15 bg-violet-400/10 p-3 text-sm text-violet-50">
                  {activePrompt.response.note}
                </div>
              </div>

              <div className="space-y-3">
                {activePrompt.response.cards.map((card) => (
                  <div
                    className="rounded-[20px] border border-white/10 bg-white/[0.04] p-4"
                    key={card.title}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <h4 className="text-base font-semibold text-white">
                        {card.title}
                      </h4>
                      <span className="rounded-full border border-white/10 bg-slate-950/45 px-2.5 py-1 text-[11px] uppercase tracking-[0.18em] text-slate-300">
                        {card.tag}
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-6 text-slate-300">
                      {card.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-slate-400">
                  Suggested actions
                </p>
                <div className="mt-3 space-y-3">
                  {activePrompt.response.actions.map((action) => {
                    const Icon = actionIcons[action.icon];

                    return (
                      <div
                        className="rounded-[20px] border border-white/10 bg-white/[0.04] p-4"
                        key={action.title}
                      >
                        <div className="flex items-start gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-sky-400/12 text-sky-100">
                            <Icon className="h-5 w-5" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-3">
                              <h4 className="text-sm font-semibold text-white">
                                {action.title}
                              </h4>
                              <span className="text-sm font-medium text-sky-100">
                                {action.cta}
                              </span>
                            </div>
                            <p className="mt-2 text-sm leading-6 text-slate-300">
                              {action.detail}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-slate-400">
                  Useful links
                </p>
                <div className="mt-3 space-y-2">
                  {activePrompt.response.links.map((link) => (
                    <a
                      className="block rounded-[18px] border border-white/10 bg-white/[0.04] px-4 py-3 transition hover:border-sky-300/20 hover:bg-white/[0.06]"
                      href={link.href}
                      key={link.label}
                    >
                      <p className="text-sm font-medium text-white">
                        {link.label}
                      </p>
                      <p className="mt-1 text-sm text-slate-400">
                        {link.caption}
                      </p>
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </SectionCard>
  );
}
