import { forwardRef } from "react";
import "./PhoneShell.css";

const PhoneShell = forwardRef(function PhoneShell({ children, screen, overlay }, ref) {
  const isAttention = overlay.phase === "opening" || (screen === "attention" && overlay.phase !== "closing");

  return (
    <div className={`phone-shell-backdrop${isAttention ? " phone-shell-backdrop--attention" : ""}`}>
      <div className="phone-shell" ref={ref}>
        {children}
        {overlay.phase !== "hidden" && (
          <div
            className={`launch-overlay launch-overlay--${overlay.phase}`}
            style={{ transformOrigin: `${overlay.x}px ${overlay.y}px` }}
          />
        )}
      </div>
    </div>
  );
});

export default PhoneShell;
