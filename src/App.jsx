import { lazy, Suspense, useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { SubscriptionProvider } from "./context/SubscriptionContext";
import ErrorBoundary from "./components/ErrorBoundary";
import Navbar from "./components/Navbar";
import "./styles/style.css";

// Lazy-loaded pages — performance optimization
const Dashboard = lazy(() => import("./pages/Dashboard"));
const Analytics  = lazy(() => import("./pages/Analytics"));
const Converter  = lazy(() => import("./pages/Converter"));

function PageLoader() {
  return (
    <div className="page-loader">
      <div className="loader-spinner" />
      <p>Loading...</p>
    </div>
  );
}

export default function App() {
  const [theme, setTheme] = useState(
    () => localStorage.getItem("theme") || "light"
  );

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => setTheme((t) => (t === "light" ? "dark" : "light"));

  return (
    <BrowserRouter>
      <SubscriptionProvider>
        <ErrorBoundary>
          <div className="app">
            <Navbar theme={theme} toggleTheme={toggleTheme} />

            {/* Suspense handles lazy-loaded page chunks */}
            <Suspense fallback={<PageLoader />}>
              <Routes>
                <Route path="/"          element={<Dashboard />} />
                <Route path="/analytics" element={<Analytics />} />
                <Route path="/converter" element={<Converter />} />
                <Route path="*"          element={<NotFound />} />
              </Routes>
            </Suspense>

            <footer className="app-footer">
              <p>SubSync &ensp;·&ensp; Data stored locally  &ensp;·&ensp; Powered by live exchange rates </p>
            </footer>
          </div>
        </ErrorBoundary>
      </SubscriptionProvider>
    </BrowserRouter>
  );
}

function NotFound() {
  return (
    <main className="main-content">
      <div className="empty-state">
        <span>◇</span>
        <p>Page not found. Use the navigation above.</p>
      </div>
    </main>
  );
}