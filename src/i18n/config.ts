export const locales = ["id", "en", "zh", "fr", "ar"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export const localeNames: Record<Locale, string> = {
  id: "Bahasa Indonesia",
  en: "English",
  zh: "简体中文",
  fr: "Français",
  ar: "العربية",
};

export const localeFlags: Record<Locale, string> = {
  id: "🇮🇩",
  en: "🇬🇧",
  zh: "🇨🇳",
  fr: "🇫🇷",
  ar: "🇸🇦",
};

export function isRtl(locale: Locale) {
  return locale === "ar";
}
