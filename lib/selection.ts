"use client";
import { useMemo, useSyncExternalStore } from "react";

// Tests a patient has picked, kept in this browser so the list follows them from page to page.
const EVT = "lab-selection";
const memory = new Map<string, string>();

function read(key: string) {
  try {
    return localStorage.getItem(key) ?? "[]";
  } catch {
    return memory.get(key) ?? "[]";
  }
}
function write(key: string, ids: string[]) {
  const v = JSON.stringify(ids);
  try {
    localStorage.setItem(key, v);
  } catch {
    memory.set(key, v);
  }
  window.dispatchEvent(new Event(EVT));
}
function subscribe(cb: () => void) {
  window.addEventListener(EVT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVT, cb);
    window.removeEventListener("storage", cb);
  };
}

export function useSelection(scope: string) {
  const key = `lab-sel:${scope || "/"}`;
  const raw = useSyncExternalStore(subscribe, () => read(key), () => "[]");
  const ids = useMemo<string[]>(() => {
    try {
      const v = JSON.parse(raw);
      return Array.isArray(v) ? v.filter((x) => typeof x === "string") : [];
    } catch {
      return [];
    }
  }, [raw]);
  return {
    ids,
    has: (id: string) => ids.includes(id),
    toggle: (id: string) => write(key, ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]),
    clear: () => write(key, []),
  };
}
