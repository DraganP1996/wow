import type { SerializedError } from "@reduxjs/toolkit";
import type { FetchBaseQueryError } from "@reduxjs/toolkit/query";

type RtkError = FetchBaseQueryError | SerializedError | undefined;

export function getErrorMessage(error: RtkError): string {
  if (!error) return "Unknown error";

  if ("status" in error) {
    if (typeof error.status === "number") {
      return `Request failed with status ${error.status}`;
    }

    if (error.status === "FETCH_ERROR") {
      return "Network error while contacting the API.";
    }

    if (error.status === "PARSING_ERROR") {
      return "Error parsing server response.";
    }

    if (error.status === "CUSTOM_ERROR") {
      return error.error || "Unexpected API error.";
    }
  }

  if ("message" in error && error.message) {
    return error.message;
  }

  return "Unexpected error.";
}
