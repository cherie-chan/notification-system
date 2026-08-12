import { homeApps } from "../mockData";
import "./MobileHomeScreen.css";

function MobileHomeScreen({ onOpenAttention, scenario }) {
  return (
    <div className="home-screen">
      <div className="home-grid">
        {homeApps.map((app) =>
          app.isAttention ? (
            <button key={app.id} type="button" className="home-app home-app-attention" onClick={onOpenAttention}>
              <span className="home-app-icon">
                <span className="home-app-icon-mark" aria-hidden="true">S</span>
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
    </div>
  );
}

export default MobileHomeScreen;
