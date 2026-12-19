// The index and every English product page as Markdown, in one file.
import { llmsFullTxt } from "../lib/pages/machine";

export const GET = () => new Response(llmsFullTxt(), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
