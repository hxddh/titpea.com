// Each product page as Markdown (lib/pages/machine.ts), at its path plus .md.
import type { APIRoute } from "astro";
import { products } from "../../content/products";
import { productMarkdown } from "../../lib/pages/machine";

export function getStaticPaths() {
  return products.map((product) => ({ params: { slug: product.slug }, props: { product } }));
}

export const GET: APIRoute = ({ props }) =>
  new Response(productMarkdown(props.product, "zh"), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
