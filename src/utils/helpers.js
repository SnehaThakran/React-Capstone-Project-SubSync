// Returns how many days until a given date string (YYYY-MM-DD)
export const daysUntil = (dateStr) => {
  if (!dateStr) return null;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(dateStr);
  target.setHours(0, 0, 0, 0);
  const diff = Math.ceil((target - today) / (1000 * 60 * 60 * 24));
  return diff;
};

// Returns a label like "in 3 days" or "overdue"
export const renewalLabel = (dateStr) => {
  const days = daysUntil(dateStr);
  if (days === null) return null;
  if (days < 0) return "Overdue";
  if (days === 0) return "Due today!";
  if (days === 1) return "Due tomorrow!";
  return `Due in ${days} days`;
};

// Returns CSS class based on urgency
export const renewalClass = (dateStr) => {
  const days = daysUntil(dateStr);
  if (days === null) return "";
  if (days < 0) return "renewal-overdue";
  if (days <= 3) return "renewal-urgent";
  if (days <= 7) return "renewal-soon";
  return "renewal-ok";
};

// Format date nicely
export const formatDate = (dateStr) => {
  if (!dateStr) return "N/A";
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

// Pie chart colors
export const CHART_COLORS = [
  "#6c63ff", "#ff6584", "#43c6ac", "#f7971e",
  "#56ccf2", "#eb5757", "#27ae60", "#f2994a",
  "#9b59b6", "#1abc9c",
];

// Category icons (emoji-based for simplicity)
export const CATEGORY_ICONS = {
  Streaming: "🎬",
  Music: "🎵",
  Gaming: "🎮",
  Productivity: "💼",
  News: "📰",
  Fitness: "💪",
  Cloud: "☁️",
  Other: "📦",
};

export const CATEGORIES = Object.keys(CATEGORY_ICONS);