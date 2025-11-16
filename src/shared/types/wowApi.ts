export interface WowResponse<T> {
  status: "ok" | "error";
  data?: T;
  error?: string;
}
