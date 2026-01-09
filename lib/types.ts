export type ProductSource = "amazon" | "awin" | "impact" | "shareasale" | "sweat";
export type ProductType = "affiliate" | "sweat";

export type Product = {
  id: string;
  product_type: ProductType;
  source: ProductSource;
  source_id: string;
  title: string;
  brand: string | null;
  category: string;
  image_url: string | null;
  price_cents: number | null;
  currency: string;
  rating: number | null;
  review_count: number | null;
  affiliate_url: string;
  is_active: boolean;
  updated_at: string;
};

export function formatPrice(p: Product) {
  if (!p.price_cents) return "—";
  const val = p.price_cents / 100;
  return new Intl.NumberFormat("en-US", { style: "currency", currency: p.currency || "USD" }).format(val);
}
