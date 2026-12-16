import { useEffect, useState } from "react";

export default function LoadingScreen() {
  const [visible, setVisible] = useState(true);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const exitTimer = window.setTimeout(() => setExiting(true), 850);
    const removeTimer = window.setTimeout(() => setVisible(false), 1200);
    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`loading-screen${exiting ? " is-exiting" : ""}`}
      role="status"
      aria-label="Loading Golden Eye Power Logistics"
    >
      <div className="loading-content">
        <img src="/mark.svg" alt="" />
        <span>Golden Eye Power Logistics</span>
        <div className="loading-indicator" aria-hidden="true">
          <span />
        </div>
      </div>
    </div>
  );
}
