"use client";

import { createContext, useContext, useEffect, useSyncExternalStore, type ReactNode } from "react";
import { dict, type Key, type L, type Lang } from "./translations";

const STORAGE_KEY = "lang";
const DEFAULT_LANG: Lang = "hi";

const listeners = new Set<() => void>();

function readLang(): Lang {
  try {
    // A ?lang=en or ?lang=hi link wins over the saved choice (handy for sharing a language-specific link)
    const q = new URLSearchParams(window.location.search).get("lang");
    if (q === "en" || q === "hi") return q;
    const v = window.localStorage.getItem(STORAGE_KEY);
    return v === "en" || v === "hi" ? v : DEFAULT_LANG;
  } catch {
    return DEFAULT_LANG;
  }
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  window.addEventListener("storage", cb);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", cb);
  };
}

type Ctx = { lang: Lang; setLang: (l: Lang) => void };
const LangContext = createContext<Ctx>({ lang: DEFAULT_LANG, setLang: () => {} });

export function LanguageProvider({ children }: { children: ReactNode }) {
  const lang = useSyncExternalStore(subscribe, readLang, () => DEFAULT_LANG);

  const setLang = (l: Lang) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, l);
    } catch {
      /* storage blocked: the choice just won't persist */
    }
    // Drop a ?lang= link parameter, otherwise it would keep overriding the toggle
    const url = new URL(window.location.href);
    if (url.searchParams.has("lang")) {
      url.searchParams.delete("lang");
      window.history.replaceState(null, "", url.toString());
    }
    listeners.forEach((cb) => cb());
  };

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}

export function useLang() {
  return useContext(LangContext);
}

/** Returns a translator: pass a dictionary key or an inline { en, hi } pair. */
export function useT() {
  const { lang } = useLang();
  return (k: Key | L, vars?: Record<string, string | number>) => {
    let s = (typeof k === "string" ? dict[k] : k)[lang];
    if (vars) for (const [name, v] of Object.entries(vars)) s = s.replaceAll(`{${name}}`, String(v));
    return s;
  };
}
