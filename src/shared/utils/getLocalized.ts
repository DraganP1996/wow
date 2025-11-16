import type { Locale } from "../types";

export const getLocalized = (locale: Locale, dictionary?: Record<string, string>) => {
  if (!dictionary) return "";

  // exact
  if (dictionary[locale]) return dictionary[locale];
  // fallback language (e.g. English)
  if (dictionary["en"]) return dictionary["en"];
  // fallback to any value
  const anyValue = Object.values(dictionary)[0];

  return anyValue ?? "";
};
