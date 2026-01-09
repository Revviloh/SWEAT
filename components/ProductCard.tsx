import Link from "next/link";
import type { Product } from "@/lib/types";
import { formatPrice } from "@/lib/types";

export function ProductCard({ p }: { p: Product }) {
  return (
    <Link href={`/product/${p.id}`} className="bg-white rounded-2xl shadow p-4 flex flex-col hover:scale-[1.02] transition">
      <div className="h-56 rounded-xl bg-cover bg-center bg-gray-200" style={{ backgroundImage: `url(${p.image_url ?? ""})` }} />
      <h3 className="text-xl font-semibold mt-4 line-clamp-2">{p.title}</h3>
      <span className="font-bold text-lg mt-2">{formatPrice(p)}</span>
      <span className="text-xs text-gray-500 mt-1">Source: {p.source}</span>
    </Link>
  );
}
