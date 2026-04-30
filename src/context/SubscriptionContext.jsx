import { createContext, useContext, useState, useEffect, useMemo } from "react";
import { getSubscriptions, saveSubscriptions } from "../utils/storage";

const SubscriptionContext = createContext(null);

export function useSubscriptions() {
  const ctx = useContext(SubscriptionContext);
  if (!ctx) throw new Error("useSubscriptions must be used inside SubscriptionProvider");
  return ctx;
}

export function SubscriptionProvider({ children }) {
  const [subs, setSubs]       = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setSubs(getSubscriptions());
    setLoading(false);
  }, []);

  useEffect(() => {
    if (!loading) saveSubscriptions(subs);
  }, [subs, loading]);

  const addSub = (sub) => {
    setSubs((prev) => [...prev, { ...sub, id: Date.now() }]);
  };

  const deleteSub = (id) => {
    setSubs((prev) => prev.filter((s) => s.id !== id));
  };

  const editSub = (id, updatedData) => {
    setSubs((prev) =>
      prev.map((s) => (s.id === id ? { ...updatedData, id } : s))
    );
  };

  // Memoized derived stats
  const stats = useMemo(() => {
    const totalMonthly = subs.reduce((sum, s) => sum + Number(s.cost), 0);
    const totalYearly  = totalMonthly * 12;
    const count        = subs.length;
    const upcoming     = subs.filter((s) => {
      if (!s.renewal) return false;
      const days = Math.ceil(
        (new Date(s.renewal) - new Date()) / (1000 * 60 * 60 * 24)
      );
      return days >= 0 && days <= 7;
    }).length;
    return { totalMonthly, totalYearly, count, upcoming };
  }, [subs]);

  const value = { subs, loading, addSub, deleteSub, editSub, stats };

  return (
    <SubscriptionContext.Provider value={value}>
      {children}
    </SubscriptionContext.Provider>
  );
}