import { setupWorker } from "msw/browser";
import { http, HttpResponse } from "msw";

export const worker = setupWorker(
  http.get("/resource", () => HttpResponse.json({ id: "abc-123" })),
);
