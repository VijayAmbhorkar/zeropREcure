export default function MachineInfoPanel({
  stream,
  stage,
  variant = "docked",
}) {
  if (!stage) return null;

  const isFloating = variant === "floating";

  // Anchor floating tooltip inside safe stage bounds so it never clips off edges
  const floatingStyle = isFloating
    ? {
        left: `${Math.min(Math.max(stage.position.x, 18), 68)}%`,
        top: `${
          stage.position.y > 54
            ? Math.max(stage.position.y - 26, 12)
            : Math.min(stage.position.y + 8, 62)
        }%`,
      }
    : undefined;

  return (
    <aside
      className={`mrf-info-panel mrf-info-panel--${variant}`}
      style={floatingStyle}
      aria-live="polite"
      aria-label={`Details for ${stage.name}`}
    >
      <div className="mrf-info-panel__header">
        <span className="mrf-info-panel__step">Stage {stage.stepNumber}</span>
        <span className="mrf-info-panel__bay">{stream.shortLabel} Line</span>
      </div>

      <p className="mrf-info-panel__title">{stage.name}</p>
      <p className="mrf-info-panel__desc">{stage.description}</p>

      <div className="mrf-info-panel__io">
        <div className="mrf-io-chip">
          <span className="mrf-io-chip__label">Input</span>
          <span className="mrf-io-chip__value">{stage.input}</span>
        </div>
        <div className="mrf-io-chip">
          <span className="mrf-io-chip__label">Output</span>
          <span className="mrf-io-chip__value">{stage.output}</span>
        </div>
      </div>
    </aside>
  );
}
