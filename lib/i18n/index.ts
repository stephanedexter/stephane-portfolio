import type { Dictionary, Locale } from "./types";
import { en } from "./en";
import { fr } from "./fr";

export const locales: Locale[] = ["en", "fr"];
export const defaultLocale: Locale = "en";

export const dictionaries: Record<Locale, Dictionary> = { en, fr };

export function isLocale(value: string | undefined | null): value is Locale {
  return value === "en" || value === "fr";
}

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries[defaultLocale];
}

export type { Dictionary, Locale };
