import { offWorkStateA, offWorkStateB } from "../mockData";
import "./OffWorkScreen.css";

function OffWorkScreen({ variant }) {
  const hasSomething = variant === "something";

  return (
    <div className="off-work-screen">
      {hasSomething ? (
        <>
          <h1 className="off-work-heading">1 thing currently needs your attention.</h1>
          <div className="off-work-held">{offWorkStateB.heldCount} other messages held.</div>

          <div className="off-work-card">
            <div className="off-work-card-title">
              {offWorkStateB.item.app} · {offWorkStateB.item.team}
            </div>
            <div className="off-work-card-message">{offWorkStateB.item.message}</div>

            <div className="off-work-card-why">Why I'm interrupting</div>
            <ul className="off-work-card-reasons">
              {offWorkStateB.item.reasons.map((reason) => (
                <li key={reason}>{reason}</li>
              ))}
            </ul>

            <div className="off-work-card-actions">
              <button type="button" className="off-work-btn-primary">
                Open
              </button>
              <button type="button" className="off-work-btn-secondary">
                Not now
              </button>
            </div>
          </div>
        </>
      ) : (
        <>
          <h1 className="off-work-heading">Nothing currently needs your attention.</h1>
          <div className="off-work-held">{offWorkStateA.heldCount} messages held</div>
        </>
      )}
    </div>
  );
}

export default OffWorkScreen;
