export const ALL_LOCALES = [
  "cs",
  "de",
  "en",
  "es",
  "es_mx",
  "fr",
  "it",
  "ja",
  "ko",
  "nl",
  "pl",
  "pr_br",
  "ru",
  "th",
  "tr",
  "uk",
  "zh_cn",
  "zh_sg",
  "zh_tw",
] as const;

export type Locale = (typeof ALL_LOCALES)[number];
