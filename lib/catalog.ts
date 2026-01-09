import { supabaseServer } from "@/lib/supabase";
import type { NormalizedProduct } from "@/lib/affiliate/normalize";

export async function upsertProducts(items: NormalizedProduct[]) {
  const sb = supabaseServer();

  const rows = items.map((i) => ({
    product_type: i.product_type ?? "affiliate",
    source: i.source,
    source_id: i.source_id,
    title: i.title,
    brand: i.brand ?? null,
    category: i.category ?? "All",
    image_url: i.image_url ?? null,
    price_cents: i.price_cents ?? null,
    currency: i.currency ?? "USD",
    rating: i.rating ?? null,
    review_count: i.review_count ?? null,
    affiliate_url: i.affiliate_url,
    is_active: i.is_active ?? true,
    updated_at: new Date().toISOString()
  }));

  const { error } = await sb.from("products").upsert(rows, { onConflict: "source,source_id" });
  if (error) throw new Error(error.message);
}

export function demoProducts(category: string) {
  const img1 = "https://images.unsplash.com/photo-1599058918144-7e7c76bb0e17?auto=format&fit=crop&w=1200&q=60";
  const img2 = "https://images.unsplash.com/photo-1600180758890-6fc4c06f1c02?auto=format&fit=crop&w=1200&q=60";
  const img3 = "https://images.unsplash.com/photo-1526402460108-673fddc3c82e?auto=format&fit=crop&w=1200&q=60";
  return [
    {
      product_type: "affiliate",
      source: "amazon",
      source_id: "amz-demo-belt",
      title: "Lifting Belt (Demo)",
      brand: "Demo Brand",
      category,
      image_url: img1,
      price_cents: 3499,
      currency: "USD",
      rating: 4.6,
      review_count: 1200,
      affiliate_url: "https://example.com",
      is_active: true
    },
    {
      product_type: "affiliate",
      source: "awin",
      source_id: "awin-demo-shorts",
      title: "Performance Shorts (Demo)",
      brand: "Demo Brand",
      category,
      image_url: img2,
      price_cents: 4999,
      currency: "USD",
      rating: 4.4,
      review_count: 320,
      affiliate_url: "https://example.com",
      is_active: true
    },
    {
      product_type: "affiliate",
      source: "amazon",
      source_id: "amz-demo-bag",
      title: "Training Duffel Bag (Demo)",
      brand: "Demo Brand",
      category,
      image_url: img3,
      price_cents: 6999,
      currency: "USD",
      rating: 4.7,
      review_count: 980,
      affiliate_url: "https://example.com",
      is_active: true
    }
  ] as any[];
}
