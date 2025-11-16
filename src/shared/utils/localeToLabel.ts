const languageNames = new Intl.DisplayNames(["en"], { type: "language" });

export const localeToLabel = (locale: string) => {
  return languageNames.of(locale) ?? locale;
};
