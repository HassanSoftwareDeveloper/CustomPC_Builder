import { useRef } from "react";

function TiltCard({ children, className = "" }) {
  const surfaceRef = useRef(null);

  const handlePointerMove = (event) => {
    if (event.pointerType !== "mouse" || !surfaceRef.current) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    const surface = surfaceRef.current;
    surface.dataset.tilting = "true";

    surface.style.setProperty("--tilt-x", `${((0.5 - y) * 8).toFixed(2)}deg`);
    surface.style.setProperty("--tilt-y", `${((x - 0.5) * 10).toFixed(2)}deg`);
    surface.style.setProperty("--glare-x", `${(x * 100).toFixed(1)}%`);
    surface.style.setProperty("--glare-y", `${(y * 100).toFixed(1)}%`);
    surface.style.setProperty("--glare-opacity", "0.7");
  };

  const resetTilt = () => {
    const surface = surfaceRef.current;
    if (!surface) return;
    delete surface.dataset.tilting;
    surface.style.setProperty("--tilt-x", "0deg");
    surface.style.setProperty("--tilt-y", "0deg");
    surface.style.setProperty("--glare-opacity", "0");
  };

  return (
    <div
      className={`tilt-card ${className}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
    >
      <div ref={surfaceRef} className="tilt-card__surface">
        {children}
      </div>
    </div>
  );
}

export default TiltCard;
