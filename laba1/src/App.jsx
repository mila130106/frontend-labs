import { Route, Routes } from "react-router";
import { AppLayout } from "./layouts/AppLayout";
import { RequireAuth } from "./components/RequireAuth";
import HomePage from "./pages/HomePage";
import { LoginPage } from "./pages/LoginPage";
import { TrafficLightPage } from "./pages/TrafficLightPage";
import { StatsPage } from "./pages/StatsPage";
import { ControlPage } from "./pages/ControlPage";
import { F1TrafficLightPage } from "./pages/F1TrafficLightPage";
import NotFoundPage from "./pages/NotFoundPage";
import "./App.css";

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/traffic-light" element={<TrafficLightPage />} />
        <Route path="/stats" element={<StatsPage />} />
        <Route element={<RequireAuth />}>
          <Route path="/control" element={<ControlPage />} />
          <Route path="/f1-traffic-light" element={<F1TrafficLightPage />} />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}