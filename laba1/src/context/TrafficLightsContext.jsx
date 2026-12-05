import { createContext, useCallback, useContext, useEffect, useState } from "react";
import * as trafficLightsApi from "../api/trafficLightsApi";

const TrafficLightsContext = createContext(null);

const SIGNAL_CYCLE = ["red", "yellow", "green"];
const F1_INTERVAL_MS = 10000;

async function loadStateFromApi() {
  const fn =
    trafficLightsApi.fetchTrafficLightState ??
    trafficLightsApi.getTrafficLightState ??
    trafficLightsApi.getTrafficLight ??
    trafficLightsApi.fetchState ??
    trafficLightsApi.getState;

  if (typeof fn === "function") {
    return await fn();
  }
  return { signal: "red" };
}

async function saveSignalToApi(signal) {
  const fn =
    trafficLightsApi.saveTrafficLightSignal ??
    trafficLightsApi.updateTrafficLightSignal ??
    trafficLightsApi.saveTrafficLightState ??
    trafficLightsApi.saveSignal ??
    trafficLightsApi.updateSignal;

  if (typeof fn === "function") {
    return await fn(signal);
  }
  return { signal };
}

export function TrafficLightsProvider({ children }) {
  const [currentSignal, setCurrentSignal] = useState("red");
  const [isAutomatic, setIsAutomatic] = useState(false);
  const [orientation, setOrientation] = useState("vertical");
  const [signalCounts, setSignalCounts] = useState({
    red: 0,
    yellow: 0,
    green: 0,
  });

  const [savedServerSignal, setSavedServerSignal] = useState(null);
  const [loadStatus, setLoadStatus] = useState("idle");
  const [loadError, setLoadError] = useState("");
  const [saveStatus, setSaveStatus] = useState("idle");
  const [saveError, setSaveError] = useState("");

  // Синхронізація з автомобільним світлофором:
  // коли авто-світлофор зелений — F1 примусово "stop" і керування заблоковане.
  const isF1ControlLocked = currentSignal === "green";
  const [f1ManualSignal, setF1ManualSignal] = useState("stop");
  const f1Signal = isF1ControlLocked ? "stop" : f1ManualSignal;

  const incrementSignalCount = useCallback((signal) => {
    setSignalCounts((prev) => ({
      ...prev,
      [signal]: (prev[signal] ?? 0) + 1,
    }));
  }, []);

  const selectSignal = useCallback(
    (signal) => {
      if (!SIGNAL_CYCLE.includes(signal)) return;
      setCurrentSignal(signal);
      incrementSignalCount(signal);
    },
    [incrementSignalCount]
  );

  const toggleOrientation = useCallback(() => {
    setOrientation((prev) => (prev === "vertical" ? "horizontal" : "vertical"));
  }, []);

  const startAutomatic = useCallback(() => {
    setIsAutomatic(true);
  }, []);

  const stopAutomatic = useCallback(() => {
    setIsAutomatic(false);
  }, []);

  const toggleF1Signal = useCallback(() => {
    if (currentSignal === "green") return;
    setF1ManualSignal((prev) => (prev === "stop" ? "start" : "stop"));
  }, [currentSignal]);

  // Автоматичний цикл автомобільного світлофора
  useEffect(() => {
    if (!isAutomatic) return;

    const timerId = setInterval(() => {
      setCurrentSignal((prev) => {
        const nextIndex = (SIGNAL_CYCLE.indexOf(prev) + 1) % SIGNAL_CYCLE.length;
        const nextSignal = SIGNAL_CYCLE[nextIndex];
        setSignalCounts((counts) => ({
          ...counts,
          [nextSignal]: (counts[nextSignal] ?? 0) + 1,
        }));
        return nextSignal;
      });
    }, 2000);

    return () => clearInterval(timerId);
  }, [isAutomatic]);

  // Автоматична зміна стану F1 кожні 10 секунд, коли авто-світлофор не зелений
  useEffect(() => {
    if (isF1ControlLocked) return;

    const intervalId = setInterval(() => {
      setF1ManualSignal((prev) => (prev === "stop" ? "start" : "stop"));
    }, F1_INTERVAL_MS);

    return () => clearInterval(intervalId);
  }, [isF1ControlLocked]);

  const reloadTrafficLights = useCallback(async () => {
    setLoadStatus("loading");
    setLoadError("");
    try {
      const data = await loadStateFromApi();
      const loadedSignal =
        typeof data === "string" ? data : data?.signal ?? data?.currentSignal;

      if (loadedSignal && SIGNAL_CYCLE.includes(loadedSignal)) {
        setCurrentSignal(loadedSignal);
        setSavedServerSignal(loadedSignal);
      }
      setLoadStatus("success");
    } catch (err) {
      setLoadStatus("error");
      setLoadError(err instanceof Error ? err.message : "Помилка завантаження");
    }
  }, []);

  const saveCurrentSignal = useCallback(async () => {
    setSaveStatus("loading");
    setSaveError("");
    try {
      await saveSignalToApi(currentSignal);
      setSavedServerSignal(currentSignal);
      setSaveStatus("success");
    } catch (err) {
      setSaveStatus("error");
      setSaveError(err instanceof Error ? err.message : "Помилка збереження");
    }
  }, [currentSignal]);

  useEffect(() => {
    reloadTrafficLights();
  }, [reloadTrafficLights]);

  const value = {
    currentSignal,
    isAutomatic,
    orientation,
    signalCounts,
    savedServerSignal,
    loadStatus,
    loadError,
    saveStatus,
    saveError,
    f1Signal,
    isF1ControlLocked,
    selectSignal,
    toggleOrientation,
    startAutomatic,
    stopAutomatic,
    toggleF1Signal,
    reloadTrafficLights,
    saveCurrentSignal,
  };

  return (
    <TrafficLightsContext.Provider value={value}>
      {children}
    </TrafficLightsContext.Provider>
  );
}

export function useTrafficLights() {
  const context = useContext(TrafficLightsContext);
  if (context === null) {
    throw new Error("useTrafficLights must be used inside TrafficLightsProvider");
  }
  return context;
}