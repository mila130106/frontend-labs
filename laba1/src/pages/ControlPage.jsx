import { Light } from "../components/Light";
import { AsyncStatus } from "../components/AsyncStatus";
import { useTrafficLights } from "../context/TrafficLightsContext";

const SIGNALS = ["red", "yellow", "green"];

export function ControlPage() {
  const {
    currentSignal,
    isAutomatic,
    orientation,
    savedServerSignal,
    loadStatus,
    loadError,
    saveStatus,
    saveError,
    selectSignal,
    toggleOrientation,
    startAutomatic,
    stopAutomatic,
    reloadTrafficLights,
    saveCurrentSignal,
  } = useTrafficLights();

  const isManualDisabled = isAutomatic || loadStatus === "loading";

  return (
    <div className="space-y-6">
      <AsyncStatus
        status={loadStatus}
        loadingText="Завантажуємо стан світлофора з сервера..."
        errorTitle="Не вдалося завантажити стан світлофора."
        errorMessage={loadError}
        onRetry={reloadTrafficLights}
      />

      {saveStatus === "error" && (
        <AsyncStatus
          status="error"
          errorTitle="Не вдалося зберегти поточний сигнал."
          errorMessage={saveError}
          onRetry={saveCurrentSignal}
        />
      )}

      {saveStatus === "success" && (
        <AsyncStatus
          status="success"
          successText="Поточний сигнал збережено на сервері."
        />
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="card bg-base-100 shadow-sm">
          <div className="card-body gap-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h1 className="card-title">Керування світлофором</h1>
              <button
                type="button"
                className="btn btn-xs btn-outline"
                onClick={toggleOrientation}
              >
                Орієнтація:{" "}
                {orientation === "vertical" ? "вертикальна" : "горизонтальна"}
              </button>
            </div>

            <div
              className={
                orientation === "horizontal"
                  ? "grid gap-3 sm:grid-cols-3"
                  : "flex flex-col gap-3"
              }
            >
              {SIGNALS.map((color) => (
                <Light
                  key={color}
                  color={color}
                  active={currentSignal === color}
                  disabled={isManualDisabled}
                  onClick={() => selectSignal(color)}
                />
              ))}
            </div>

            <p className="text-sm text-base-content/75">
              Збережений на сервері сигнал:{" "}
              <strong className="font-semibold">
                {savedServerSignal ?? "немає даних"}
              </strong>
            </p>
          </div>
        </section>

        <section className="card bg-base-100 shadow-sm">
          <div className="card-body gap-4">
            <h2 className="card-title">Режим і збереження</h2>

            <div className="text-sm text-base-content/80">
              Автоматичний режим:{" "}
              <strong className="font-semibold">
                {isAutomatic ? "працює" : "вимкнено"}
              </strong>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                className="btn btn-primary"
                onClick={startAutomatic}
                disabled={isAutomatic}
              >
                Запустити автоматичний режим
              </button>

              <button
                type="button"
                className="btn btn-error btn-outline"
                onClick={stopAutomatic}
                disabled={!isAutomatic}
              >
                Зупинити автоматичний режим
              </button>

              <button
                type="button"
                className="btn btn-outline"
                onClick={saveCurrentSignal}
                disabled={saveStatus === "loading"}
                aria-busy={saveStatus === "loading"}
              >
                {saveStatus === "loading"
                  ? "Збереження…"
                  : "Зберегти поточний сигнал"}
              </button>
            </div>

            {isAutomatic && (
              <p className="text-sm text-base-content/70">
                Ручне перемикання сигналу недоступне, поки працює автоматичний
                режим.
              </p>
            )}

            {saveStatus === "loading" && (
              <p className="text-sm text-base-content/70">
                Збереження тимчасово недоступне, поки попередній запит не
                завершено.
              </p>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}