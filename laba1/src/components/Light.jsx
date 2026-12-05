const LIGHT_STYLES = {
  red: {
    active: "bg-red-500 shadow-lg shadow-red-500/40",
    inactive: "bg-red-950/30",
    label: "Червоний",
  },
  yellow: {
    active: "bg-yellow-400 shadow-lg shadow-yellow-400/40",
    inactive: "bg-yellow-950/30",
    label: "Жовтий",
  },
  green: {
    active: "bg-green-500 shadow-lg shadow-green-500/40",
    inactive: "bg-green-950/30",
    label: "Зелений",
  },
};

export function Light({ color, active, onClick, disabled = false }) {
  const style = LIGHT_STYLES[color] ?? {
    active: "bg-base-content",
    inactive: "bg-base-300",
    label: color,
  };

  return (
    <div className="flex items-center justify-between gap-3 rounded-box border border-base-300 bg-base-200/60 px-4 py-3">
      <div className="flex items-center gap-3">
        <span
          className={`size-10 shrink-0 rounded-full transition ${
            active ? style.active : style.inactive
          }`}
          aria-hidden="true"
        />
        <span className="font-medium">{style.label}</span>
        {active && <span className="badge badge-neutral">Активний</span>}
      </div>

      {typeof onClick === "function" && (
        <button
          type="button"
          className="btn btn-sm btn-outline"
          onClick={onClick}
          disabled={disabled}
        >
          Увімкнути
        </button>
      )}
    </div>
  );
}