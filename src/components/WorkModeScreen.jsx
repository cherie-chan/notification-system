import { useState } from "react";
import { workModeData } from "../mockData";
import AttentionItem from "./AttentionItem";
import "./WorkModeScreen.css";

const today = new Date().toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" });

function WorkModeScreen() {
  const [openKey, setOpenKey] = useState(null);

  const toggle = (key) => setOpenKey((current) => (current === key ? null : key));

  return (
    <div className="work-mode-screen">
      <div className="eyebrow work-mode-eyebrow">At work · {today}</div>
      <h1 className="work-mode-greeting">You're back.</h1>

      <ul className="work-mode-metrics">
        {workModeData.metrics.map((metric) => {
          const isOpen = metric.expandKey && openKey === metric.expandKey;

          return (
            <li key={metric.label}>
              {metric.expandKey ? (
                <button
                  type="button"
                  className="work-mode-metric-btn disclosure"
                  aria-expanded={isOpen}
                  onClick={() => toggle(metric.expandKey)}>
                  <AttentionItem
                    title={`${metric.value} ${metric.label}`}
                    muted={metric.dot !== "yellow"}
                  />
                </button>
              ) : (
                <AttentionItem
                  title={`${metric.value} ${metric.label}`}
                  muted={metric.dot !== "yellow"}
                />
              )}

              {isOpen && metric.expandKey === "worthAttention" && (
                <div className="work-mode-card">
                  {workModeData.worthAttention.map((entry) => (
                    <AttentionItem key={entry.title} title={entry.title} subtitle={entry.subtitle} />
                  ))}
                </div>
              )}

              {isOpen && metric.expandKey === "cameIn" && (
                <div className="work-mode-card">
                  {workModeData.cameIn.map((entry) => (
                    <AttentionItem key={entry.title} title={entry.title} subtitle={entry.subtitle} />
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
