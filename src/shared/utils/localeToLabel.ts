import type { Locale } from "../types";

const languageNames = new Intl.DisplayNames(["en"], { type: "language" });

export const localeToLabel = (locale: Locale) => {
  return languageNames.of(locale) ?? locale;
};
