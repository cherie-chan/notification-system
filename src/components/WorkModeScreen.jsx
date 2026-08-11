import { useState } from "react";
import { workModeData } from "../mockData";
import AttentionItem from "./AttentionItem";
import "./WorkModeScreen.css";

function WorkModeScreen() {
  const [openKey, setOpenKey] = useState(null);

  const toggle = (key) => setOpenKey((current) => (current === key ? null : key));

  return (
    <div className="work-mode-screen">
      <h1 className="work-mode-greeting">You're back.</h1>

      <ul className="work-mode-metrics">
        {workModeData.metrics.map((metric) => {
          const isOpen = metric.expandKey && openKey === metric.expandKey;

          return (
            <li key={metric.label}>
              {metric.expandKey ? (
                <button
                  type="button"
                  className="work-mode-metric-btn"
                  aria-expanded={isOpen}
                  onClick={() => toggle(metric.expandKey)}>
                  <AttentionItem
                    dot={metric.dot}
                    title={`${metric.value} ${metric.label}`}
                    muted={metric.dot !== "yellow"}
                  />
                </button>
              ) : (
                <AttentionItem
                  dot={metric.dot}
                  title={`${metric.value} ${metric.label}`}
                  muted={metric.dot !== "yellow"}
                />
              )}

              {isOpen && metric.expandKey === "worthAttention" && (
                <div className="work-mode-card">
                  {workModeData.worthAttention.map((entry) => (
                    <AttentionItem key={entry.title} dot={entry.dot} title={entry.title} subtitle={entry.subtitle} />
                  ))}
                </div>
              )}

              {isOpen && metric.expandKey === "learned" && (
                <div className="work-mode-card">
                  <div className="work-mode-learned">{workModeData.learned}</div>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default WorkModeScreen;
