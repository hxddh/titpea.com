// Every product's facts as JSON, both languages side by side.
import { catalogJson } from "../lib/pages/machine";

export const GET = () =>
  new Response(`${JSON.stringify(catalogJson(), null, 2)}\n`, {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
