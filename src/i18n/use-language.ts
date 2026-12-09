"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/i18n/config";

type Messages = typeof import("@/messages/en.json");

const dictionaries: Record<Locale, () => Promise<Messages>> = {
  id: () => import("@/messages/id.json"),
  en: () => import("@/messages/en.json"),
  zh: () => import("@/messages/zh.json"),
  fr: () => import("@/messages/fr.json"),
  ar: () => import("@/messages/ar.json"),
};

export function useLanguage() {
  const [locale, setLocale] = useState<Locale>("en");
  const [messages, setMessages] = useState<Messages | null>(null);

  useEffect(() => {
    const update = async (next?: Locale) => {
      const selected = next ??
        (localStorage.getItem("nusa-dhipa-locale") as Locale | null) ??
        "en";

      if (!(selected in dictionaries)) return;

      setLocale(selected);
      const dictionary = await dictionaries[selected]();
      setMessages(dictionary);
    };

    update();

    const handler = (event: Event) => {
      const customEvent = event as CustomEvent<{ locale: Locale }>;
      update(customEvent.detail.locale);
    };

    window.addEventListener("nusa-dhipa-language-change", handler);
    return () => window.removeEventListener(
      "nusa-dhipa-language-change",
      handler
    );
  }, []);

  function t(path: string): string {
    const value = path.split(".").reduce<unknown>((current, key) => {
      if (current && typeof current === "object" && key in current) {
        return (current as Record<string, unknown>)[key];
      }
      return undefined;
    }, messages);

    return typeof value === "string" ? value : path;
  }

  return { locale, messages, t };
}
