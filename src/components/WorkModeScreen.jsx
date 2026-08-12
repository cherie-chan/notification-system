import { useState } from "react";
import { workModeData } from "../mockData";
import AttentionItem from "./AttentionItem";
import "./WorkModeScreen.css";

const expandedLists = {
  worthAttention: workModeData.worthAttention,
  cameIn: workModeData.cameIn,
  learned: workModeData.learned,
};

function WorkModeScreen() {
  const [openKey, setOpenKey] = useState(null);

  const toggle = (key) => setOpenKey((current) => (current === key ? null : key));

  return (
    <div className="work-mode-screen">
      <div className="eyebrow work-mode-eyebrow">At work</div>
      <h1 className="work-mode-greeting">While you were away.</h1>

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
                  <AttentionItem title={`${metric.value} ${metric.label}`} muted={metric.dot !== "yellow"} />
                </button>
              ) : (
                <AttentionItem title={`${metric.value} ${metric.label}`} muted={metric.dot !== "yellow"} />
              )}

              {isOpen && (
                <div className="work-mode-card list-dash">
                  {expandedLists[metric.expandKey].map((entry) => (
                    <AttentionItem key={entry.title} title={entry.title} subtitle={entry.subtitle} />
                  ))}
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
