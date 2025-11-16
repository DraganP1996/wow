export interface NormalizedCollection<T, Id extends string | number = string> {
  ids: Id[];
  entities: Record<Id, T>;
}
