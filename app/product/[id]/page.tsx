import type { Product } from "@/lib/types";
import { formatPrice } from "@/lib/types";
import Link from "next/link";

async function getProduct(id: string) {
  const base = process.env.APP_BASE_URL || "http://localhost:3000";
  const res = await fetch(`${base}/api/products/${id}`, { cache: "no-store" });
  if (!res.ok) return null;
  const json = await res.json();
  return json.product as Product;
}

async function getRecs(category: string) {
  const base = process.env.APP_BASE_URL || "http://localhost:3000";
  const res = await fetch(`${base}/api/ai/recommend`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ category }),
    cache: "no-store"
  });
  if (!res.ok) return [] as Product[];
  const json = await res.json();
  return (json.recommendations ?? []) as Product[];
}

export default async function ProductPage({ params }: { params: { id: string } }) {
  const product = await getProduct(params.id);
  if (!product) return <div className="p-10">Product not found.</div>;

  const recs = await getRecs(product.category);

  return (
    <div className="p-10 grid grid-cols-1 md:grid-cols-2 gap-10">
      <div className="h-96 rounded-2xl bg-cover bg-center shadow bg-gray-200" style={{ backgroundImage: `url(${product.image_url ?? ""})` }} />
      <div>
        <h2 className="text-4xl font-bold">{product.title}</h2>
        <p className="text-gray-600 mt-3">Curated from top brands with the highest-earning affiliate link. SWEAT originals coming soon.</p>
        <p className="text-3xl font-semibold mt-6">{formatPrice(product)}</p>

        <a href={product.affiliate_url} target="_blank" rel="noreferrer" className="inline-block mt-6 px-6 py-3 bg-black text-white rounded-xl hover:bg-gray-800">
          Buy Now
        </a>

        <div className="mt-10">
          <h3 className="text-2xl font-bold mb-4">Recommended</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {recs.filter((r) => r.id !== product.id).slice(0, 4).map((r) => (
              <Link key={r.id} href={`/product/${r.id}`} className="bg-white rounded-xl shadow p-4 flex flex-col">
                <div className="h-40 bg-cover bg-center rounded bg-gray-200" style={{ backgroundImage: `url(${r.image_url ?? ""})` }} />
                <span className="mt-2 font-semibold line-clamp-2">{r.title}</span>
                <span className="text-sm text-gray-600">{formatPrice(r)}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
