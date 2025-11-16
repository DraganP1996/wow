import type { NormalizedCollection } from "../types";

export function normalize<T>(data: Record<string, T>): NormalizedCollection<T, string> {
  const ids = Object.keys(data);
  return {
    ids,
    entities: data,
  };
}
