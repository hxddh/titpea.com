// The index coding agents look for (llmstxt.org), from lib/pages/machine.ts.
import { llmsTxt } from "../lib/pages/machine";

export const GET = () => new Response(llmsTxt(), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
