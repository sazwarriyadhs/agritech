"use client";

import { useEffect, useState } from "react";
import {
  localeFlags,
  localeNames,
  locales,
  type Locale,
} from "@/i18n/config";
import { ChevronDown, Languages } from "lucide-react";

export function LanguageSwitcher() {
  const [locale, setLocale] = useState<Locale>("en");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("nusa-dhipa-locale") as Locale | null;
    const browser = navigator.language.split("-")[0] as Locale;
    const initial = saved && locales.includes(saved)
      ? saved
      : locales.includes(browser)
        ? browser
        : "en";

    setLocale(initial);
    document.documentElement.lang = initial;
    document.documentElement.dir = initial === "ar" ? "rtl" : "ltr";
  }, []);

  function changeLanguage(next: Locale) {
    setLocale(next);
    localStorage.setItem("nusa-dhipa-locale", next);
    document.documentElement.lang = next;
    document.documentElement.dir = next === "ar" ? "rtl" : "ltr";
    setOpen(false);
    window.dispatchEvent(
      new CustomEvent("nusa-dhipa-language-change", {
        detail: { locale: next },
      })
    );
  }

  return (
    <div className="relative z-50">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-label="Select language"
        aria-expanded={open}
        className="flex items-center gap-2 rounded-full border border-[#174D2A]/15 bg-white/80 px-3 py-2 text-sm font-semibold text-[#174D2A] shadow-sm transition hover:border-[#61AD02] hover:bg-[#F5F8F2]"
      >
        <Languages size={16} />
        <span className="text-lg">{localeFlags[locale]}</span>
        <span>{locale.toUpperCase()}</span>
        <ChevronDown
          size={14}
          className={`transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <>
          <button
            aria-label="Close language menu"
            className="fixed inset-0 z-40 cursor-default"
            onClick={() => setOpen(false)}
          />
          <div className="absolute right-0 top-full z-50 mt-2 w-56 overflow-hidden rounded-2xl border border-[#174D2A]/10 bg-white p-2 shadow-xl">
            {locales.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => changeLanguage(item)}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm transition hover:bg-[#F5F8F2] ${
                  locale === item
                    ? "bg-[#F5F8F2] font-bold text-[#174D2A]"
                    : "text-gray-700"
                }`}
              >
                <span className="text-xl">{localeFlags[item]}</span>
                <span className="flex-1">{localeNames[item]}</span>
                <span className="text-xs text-gray-400">
                  {item.toUpperCase()}
                </span>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
