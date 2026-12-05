import { useTrafficLights } from "../context/TrafficLightsContext";

export function StatsPage() {
  const { counts, totalClicks, savedServerSignal, currentSignal } =
    useTrafficLights();

  return (
    <section className="card bg-base-100 shadow-sm">
      <div className="card-body gap-4">
        <h1 className="card-title">Статистика сигналів</h1>

        <div className="stats stats-vertical w-full border border-base-300 bg-base-100 shadow-xs lg:stats-horizontal">
          <div className="stat">
            <div className="stat-title">Червоний</div>
            <div className="stat-value">{counts.red ?? 0}</div>
          </div>

          <div className="stat">
            <div className="stat-title">Жовтий</div>
            <div className="stat-value">{counts.yellow ?? 0}</div>
          </div>

          <div className="stat">
            <div className="stat-title">Зелений</div>
            <div className="stat-value">{counts.green ?? 0}</div>
          </div>

          <div className="stat">
            <div className="stat-title">Усього натискань</div>
            <div className="stat-value">{totalClicks}</div>
          </div>
        </div>

        <p className="text-sm text-base-content/75">
          Активний сигнал: <strong className="font-semibold">{currentSignal}</strong>{" "}
          · Збережено на сервері:{" "}
          <strong className="font-semibold">
            {savedServerSignal ?? "немає даних"}
          </strong>
        </p>
      </div>
    </section>
  );
}