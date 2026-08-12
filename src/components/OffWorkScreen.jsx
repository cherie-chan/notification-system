import { useState } from "react";
import { offWorkStateA, offWorkStateB } from "../mockData";
import SlackIcon from "./icons/SlackIcon";
import AttentionItem from "./AttentionItem";
import "./OffWorkScreen.css";

function OffWorkScreen({ variant }) {
  const hasSomething = variant === "something";
  const [showWhy, setShowWhy] = useState(false);
  const [showHeld, setShowHeld] = useState(false);

  return (
    <div className="off-work-screen">
      <div className="eyebrow off-work-eyebrow">Off work</div>

      {hasSomething ? (
        <>
          <h1 className="off-work-heading">1 thing worth interrupting you for.</h1>

          <button
            type="button"
            className="off-work-held disclosure off-work-disclosure"
            aria-expanded={showHeld}
            onClick={() => setShowHeld((open) => !open)}>
            {offWorkStateB.heldCount} other messages held
          </button>
          {showHeld && (
            <div className="off-work-held-list list-dash">
              {offWorkStateB.held.map((entry) => (
                <AttentionItem key={entry.app} title={entry.app} subtitle={entry.message} />
              ))}
            </div>
          )}

          <div className="off-work-card">
            <div className="off-work-card-header">
              <span className="off-work-card-icon" aria-hidden="true">
                <SlackIcon className="off-work-card-icon-svg" />
              </span>
              <div className="off-work-card-header-text">
                <div className="off-work-card-title">{offWorkStateB.item.app}</div>
                <div className="off-work-card-team">{offWorkStateB.item.team}</div>
              </div>
            </div>
            <div className="off-work-card-message">{offWorkStateB.item.message}</div>

            <button
              type="button"
              className="off-work-card-why disclosure off-work-disclosure"
              aria-expanded={showWhy}
              onClick={() => setShowWhy((open) => !open)}>
              Why I'm interrupting
            </button>
            {showWhy && (
              <ul className="off-work-card-reasons list-dash">
                {offWorkStateB.item.reasons.map((reason) => (
                  <li key={reason}>{reason}</li>
                ))}
              </ul>
            )}

            <div className="off-work-card-actions">
              <button type="button" className="off-work-btn-primary">
                Open
                <span className="off-work-btn-arrow" aria-hidden="true">
                  →
                </span>
              </button>
              <button type="button" className="off-work-btn-secondary">
                Not now
              </button>
            </div>
          </div>
        </>
      ) : (
        <>
          <h1 className="off-work-heading">Nothing worth interrupting you for.</h1>
          <div className="off-work-held">{offWorkStateA.heldCount} messages held</div>
        </>
      )}
    </div>
  );
}

export default OffWorkScreen;
