// Utility functions to read/write subscriptions from localStorage

export const getSubscriptions = () => {
  try {
    return JSON.parse(localStorage.getItem("subs")) || [];
  } catch {
    return [];
  }
};

export const saveSubscriptions = (data) => {
  localStorage.setItem("subs", JSON.stringify(data));
};