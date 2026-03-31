export const createId = (prefix) =>
  `${prefix}-${Math.random().toString(36).slice(2, 10)}`;

export const today = () => new Date().toISOString().slice(0, 10);

export const addDays = (dateString, days) => {
  const date = new Date(dateString);
  date.setDate(date.getDate() + days);
  return date.toISOString().slice(0, 10);
};

export const formatDate = (value) =>
  value ? new Date(value).toLocaleDateString() : "Not set";

export const daysLate = (dueDate) => {
  if (!dueDate) return 0;
  const now = new Date(today());
  const due = new Date(dueDate);
  const diff = Math.floor((now - due) / (1000 * 60 * 60 * 24));
  return diff > 0 ? diff : 0;
};
