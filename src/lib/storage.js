const HISTORY_KEY = "placement_history_v1";
const SELECTED_ID_KEY = "placement_selected_result_id_v1";

function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJSON(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function getHistory() {
  return readJSON(HISTORY_KEY, []);
}

export function saveHistoryEntry(entry) {
  const current = getHistory();
  const updated = [entry, ...current];
  writeJSON(HISTORY_KEY, updated);
  setSelectedResultId(entry.id);
}

export function updateHistoryEntry(id, updater) {
  const current = getHistory();
  let changed = false;
  const updated = current.map((entry) => {
    if (entry.id !== id) return entry;
    changed = true;
    return typeof updater === "function" ? updater(entry) : { ...entry, ...updater };
  });
  if (changed) writeJSON(HISTORY_KEY, updated);
  return changed;
}

export function setSelectedResultId(id) {
  localStorage.setItem(SELECTED_ID_KEY, id || "");
}

export function getSelectedResultId() {
  return localStorage.getItem(SELECTED_ID_KEY) || "";
}

export function getResultById(id) {
  const all = getHistory();
  return all.find((item) => item.id === id) || null;
}

export function getLatestResult() {
  return getHistory()[0] || null;
}
