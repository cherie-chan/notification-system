import { homeApps } from "../mockData";
import "./MobileHomeScreen.css";

// 0 = flooded with notifications, 1 = normal (nothing needs attention), 2 = exception (something needs attention)
const SCENARIOS = [0, 1, 2];

function MobileHomeScreen({ onOpenAttention, scenario, onScenarioChange, hideScenarios }) {
  return (
    <div className="home-screen">
      <div className="home-grid">
        {homeApps.map((app) =>
          app.isAttention ? (
            <button key={app.id} type="button" className="home-app home-app-attention" onClick={onOpenAttention}>
              <span className="home-app-icon">
                {scenario === 2 && <span className="home-app-badge">1</span>}
              </span>
              <span className="home-app-label">{app.name}</span>
            </button>
          ) : (
            <div key={app.id} className="home-app">
              <span className="home-app-icon" />
              <span className="home-app-label">{app.name}</span>
            </div>
          ),
        )}
      </div>

      {!hideScenarios && (
        <div className="home-scenarios">
          {SCENARIOS.map((n) => (
            <button
              key={n}
              type="button"
              className={`home-scenario${scenario === n ? " active" : ""}`}
              onClick={() => onScenarioChange(n)}
            >
              {n}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default MobileHomeScreen;
