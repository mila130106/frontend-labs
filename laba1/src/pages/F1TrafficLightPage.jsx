import { Light } from "../components/Light";
import { F1TrafficLight } from "../components/F1TrafficLight";
import { useTrafficLights } from "../context/TrafficLightsContext";

const SIGNALS = ["red", "yellow", "green"];

export function F1TrafficLightPage() {
  const {
    currentSignal,
    f1Signal,
    isF1ControlLocked,
    toggleF1Signal,
  } = useTrafficLights();

  const nextActionLabel =
    f1Signal === "start" ? "Перемкнути на «Стоп»" : "Перемкнути на «Старт»";

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Світлофор F1</h1>
        <p className="text-sm text-base-content/70">
          Стан світлофора F1 змінюється автоматично кожні 10 секунд або вручну,
          якщо автомобільний світлофор не світить зеленим.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <section className="card bg-base-100 shadow-sm">
          <div className="card-body gap-4">
            <h2 className="card-title text-lg">Автомобільний світлофор</h2>
            <p className="text-sm text-base-content/75">
              Поточний сигнал:{" "}
              <strong className="font-semibold uppercase">
                {currentSignal}
              </strong>
            </p>

            <div className="flex flex-col gap-2.5">
              {SIGNALS.map((color) => (
                <Light
                  key={color}
                  color={color}
                  active={currentSignal === color}
                />
              ))}
            </div>
          </div>
        </section>

        <section className="card bg-base-100 shadow-sm">
          <div className="card-body gap-4">
            <h2 className="card-title text-lg">Керування світлофором F1</h2>

            <F1TrafficLight signal={f1Signal} />

            <div className="space-y-2 pt-1">
              <button
                type="button"
                className="btn btn-primary w-full"
                onClick={toggleF1Signal}
                disabled={isF1ControlLocked}
                aria-disabled={isF1ControlLocked}
              >
                {isF1ControlLocked
                  ? "Керування F1 заблоковано"
                  : nextActionLabel}
              </button>

              <p className="text-xs text-base-content/75">
                Статус кнопки:{" "}
                <strong>
                  {isF1ControlLocked ? "заблокована" : "активна"}
                </strong>
                .{" "}
                {isF1ControlLocked && (
                  <span className="text-error">
                    Не можна змінювати, коли авто-світлофор зелений.
                  </span>
                )}
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}