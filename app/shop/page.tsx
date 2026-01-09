import { categories } from "@/lib/brand";
import type { Product } from "@/lib/types";
import { ProductCard } from "@/components/ProductCard";
import Link from "next/link";

async function getProducts(category: string) {
  const qs = new URLSearchParams({ category, limit: "60" });
  const base = process.env.APP_BASE_URL || "http://localhost:3000";
  const res = await fetch(`${base}/api/products?${qs.toString()}`, { cache: "no-store" });
  if (!res.ok) return [] as Product[];
  const json = await res.json();
  return (json.products ?? []) as Product[];
}

export default async function Shop({ searchParams }: { searchParams: { category?: string } }) {
  const category = searchParams.category ?? "All";
  const products = await getProducts(category);

  return (
    <div className="p-10">
      <div className="flex gap-3 mb-6 overflow-x-auto">
        {categories.map((c) => (
          <Link key={c} href={`/shop?category=${encodeURIComponent(c)}`} className={`px-4 py-2 rounded-xl ${category === c ? "bg-black text-white" : "bg-white shadow"}`}>
            {c}
          </Link>
        ))}
      </div>

      {products.length === 0 ? (
        <div className="bg-white rounded-2xl shadow p-6">
          <h3 className="text-xl font-semibold">No products yet</h3>
          <p className="text-gray-600 mt-2">Seed the catalog by visiting your refresh endpoint once:</p>
          <p className="mt-2 font-mono text-sm bg-gray-100 rounded p-2 overflow-x-auto">{`/api/cron/refresh?secret=YOUR_CRON_SECRET`}</p>
        </div>
      ) : (
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((p) => <ProductCard key={p.id} p={p} />)}
        </section>
      )}
    </div>
  );
}
