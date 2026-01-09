import { z } from "zod";
import type { ProductSource } from "@/lib/types";

export const NormalizedProductSchema = z.object({
  product_type: z.enum(["affiliate", "sweat"]).default("affiliate"),
  source: z.custom<ProductSource>(),
  source_id: z.string(),
  title: z.string(),
  brand: z.string().nullable().optional(),
  category: z.string().default("All"),
  image_url: z.string().url().nullable().optional(),
  price_cents: z.number().int().nullable().optional(),
  currency: z.string().default("USD"),
  rating: z.number().nullable().optional(),
  review_count: z.number().int().nullable().optional(),
  affiliate_url: z.string().url(),
  is_active: z.boolean().default(true)
});

export type NormalizedProduct = z.infer<typeof NormalizedProductSchema>;

export function normalize(source: ProductSource, raw: any): NormalizedProduct {
  return NormalizedProductSchema.parse({ source, ...raw });
}
