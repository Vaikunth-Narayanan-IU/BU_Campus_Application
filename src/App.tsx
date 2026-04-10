import { AICompanionPanel } from "./components/ai-companion-panel";
import { AlertsPanel } from "./components/alerts-panel";
import { AmbientBackground } from "./components/ambient-background";
import { BelongingSection } from "./components/belonging-section";
import { JourneyFlow } from "./components/journey-flow";
import { LifeSetupSection } from "./components/life-setup-section";
import { OnboardingTimeline } from "./components/onboarding-timeline";
import { StatusBoard } from "./components/status-board";
import { TodayPlanPanel } from "./components/today-plan-panel";
import { TopBar } from "./components/top-bar";
import {
  belongingRecommendations,
  companionPrompts,
  journeyStages,
  lifeSetupTracks,
  semesterTracker,
  smartAlerts,
  statusIndicators,
  studentProfile,
  todayPlan,
} from "./data/mock-data";

function App() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#050816] text-slate-100">
      <AmbientBackground />

      <div className="relative mx-auto max-w-[1500px] px-4 py-4 sm:px-6 lg:px-8 lg:py-6">
        <TopBar alertCount={smartAlerts.length} profile={studentProfile} />

        <main className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1.42fr)_400px] 2xl:grid-cols-[minmax(0,1.55fr)_420px]">
          <div className="space-y-6">
            <div id="dashboard">
              <TodayPlanPanel
                plan={todayPlan}
                profile={studentProfile}
                tracker={semesterTracker}
              />
            </div>

            <div className="grid gap-6 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
              <OnboardingTimeline tracker={semesterTracker} />
              <StatusBoard items={statusIndicators} />
            </div>

            <div id="journey">
              <JourneyFlow stages={journeyStages} />
            </div>

            <div className="grid gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
              <div id="belonging">
                <BelongingSection recommendations={belongingRecommendations} />
              </div>

              <div id="life-setup">
                <LifeSetupSection tracks={lifeSetupTracks} />
              </div>
            </div>
          </div>

          <div className="space-y-6 xl:sticky xl:top-6 xl:self-start">
            <div id="assistant">
              <AICompanionPanel
                profile={studentProfile}
                prompts={companionPrompts}
              />
            </div>
            <div id="alerts">
              <AlertsPanel alerts={smartAlerts} />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
