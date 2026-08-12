import { useState, useRef, useCallback } from "react";
import PhoneShell from "./components/PhoneShell";
import MobileHomeScreen from "./components/MobileHomeScreen";
import AttentionApp from "./components/AttentionApp";
import NotificationStack from "./components/NotificationStack";
import ScenarioSwitcher from "./components/ScenarioSwitcher";

const ANIM_MS = 420;

function App() {
  const [screen, setScreen] = useState("home");
  const [overlay, setOverlay] = useState({ phase: "hidden", x: 0, y: 0 });
  const [scenario, setScenario] = useState(1);
  const phoneRef = useRef(null);

  const handleOpenAttention = useCallback((e) => {
    const iconEl = e.currentTarget.querySelector(".home-app-icon") ?? e.currentTarget;
    const iconRect = iconEl.getBoundingClientRect();
    const phoneRect = phoneRef.current.getBoundingClientRect();
    const x = iconRect.left + iconRect.width / 2 - phoneRect.left;
    const y = iconRect.top + iconRect.height / 2 - phoneRect.top;
    setOverlay({ phase: "opening", x, y });
    setTimeout(() => {
      setScreen("attention");
      setOverlay((prev) => ({ ...prev, phase: "hidden" }));
    }, ANIM_MS);
  }, []);

  const handleGoHome = useCallback(() => {
    setOverlay((prev) => ({ ...prev, phase: "closing" }));
    setTimeout(() => {
      setScreen("home");
      setOverlay((prev) => ({ ...prev, phase: "hidden" }));
    }, ANIM_MS);
  }, []);

  const showHome = screen === "home" || overlay.phase === "closing";

  return (
    <>
      <PhoneShell ref={phoneRef} screen={screen} overlay={overlay}>
        {showHome ? (
          <MobileHomeScreen onOpenAttention={handleOpenAttention} scenario={scenario} />
        ) : (
          <AttentionApp onGoHome={handleGoHome} scenario={scenario} />
        )}
        {scenario === 0 && <NotificationStack />}
      </PhoneShell>
      <ScenarioSwitcher scenario={scenario} onScenarioChange={setScenario} />
    </>
  );
}

export default App;
