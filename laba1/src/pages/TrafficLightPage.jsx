import { Link } from "react-router";
import { Light } from "../components/Light";
import { AsyncStatus } from "../components/AsyncStatus";
import { useTrafficLights } from "../context/TrafficLightsContext";
import { useAuth } from "../auth/AuthContext";

const SIGNALS = ["red", "yellow", "green"];

export function TrafficLightPage() {
  const { isAuthenticated } = useAuth();
  const {
    currentSignal,
    isAutomatic,
    orientation,
    savedServerSignal,
    loadStatus,
    loadError,
    toggleOrientation,
    reloadTrafficLights,
  } = useTrafficLights();

  return (
    <div className="space-y-6">
      <AsyncStatus
        status={loadStatus}
        loadingText="Завантажуємо стан світлофора з сервера..."
        errorTitle="Не вдалося завантажити стан світлофора."
        errorMessage={loadError}
        onRetry={reloadTrafficLights}
      />

      <section className="card bg-base-100 shadow-sm">
        <div className="card-body gap-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h1 className="card-title">Світлофор</h1>
              <p className="text-sm text-base-content/70">
                Публічний перегляд стану · Авторежим:{" "}
                <strong className="font-semibold">
                  {isAutomatic ? "працює" : "вимкнено"}
                </strong>
              </p>
            </div>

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
              />
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-base-300 pt-3 text-sm text-base-content/75">
            <p>
              Збережений на сервері сигнал:{" "}
              <strong className="font-semibold">
                {savedServerSignal ?? "немає даних"}
              </strong>
            </p>

            {isAuthenticated ? (
              <Link to="/control" className="link link-primary font-medium">
                Перейти до керування та збереження (/control)
              </Link>
            ) : (
              <p>
                Увійдіть, щоб керувати сигналами та змінювати збережений
                серверний стан.{" "}
                <Link to="/login" className="link link-primary font-medium">
                  Увійти
                </Link>
              </p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}