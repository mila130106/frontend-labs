export function F1TrafficLight({ signal }) {
  const isStart = signal === "start";

  return (
    <div
      className="flex flex-col items-center gap-4 rounded-box border border-base-300 bg-base-200 p-5"
      role="region"
      aria-label="Світлофор Формули-1"
    >
      <div className="flex items-center gap-6 rounded-full bg-neutral px-6 py-4 shadow-inner">
        <div className="flex flex-col items-center gap-1.5">
          <span
            className={`h-10 w-10 rounded-full border border-base-100/20 transition-opacity ${
              !isStart
                ? "bg-error opacity-100 shadow-md"
                : "bg-error/25 opacity-40"
            }`}
            aria-hidden="true"
          />
          <span className="text-xs font-medium text-neutral-content">Стоп</span>
        </div>

        <div className="flex flex-col items-center gap-1.5">
          <span
            className={`h-10 w-10 rounded-full border border-base-100/20 transition-opacity ${
              isStart
                ? "bg-success opacity-100 shadow-md"
                : "bg-success/25 opacity-40"
            }`}
            aria-hidden="true"
          />
          <span className="text-xs font-medium text-neutral-content">
            Старт
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2 text-sm">
        <span>Поточний стан F1:</span>
        <span
          className={`badge ${isStart ? "badge-success" : "badge-error"}`}
        >
          {isStart ? "Старт (зелене)" : "Стоп (червоне)"}
        </span>
      </div>
    </div>
  );
}