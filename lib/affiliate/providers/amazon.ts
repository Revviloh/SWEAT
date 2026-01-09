import { normalize } from "@/lib/affiliate/normalize";
import { paapiSearchItems } from "@/lib/amazon/paapi";
import { demoProducts } from "@/lib/catalog";

function keywordsForCategory(category: string) {
  const map: Record<string, string> = {
    Belts: "weightlifting belt gym",
    Straps: "lifting straps gym",
    Bags: "gym duffel bag",
    Shorts: "men workout shorts",
    Shirts: "compression shirt gym",
    "Pump Covers": "oversized workout shirt pump cover",
    All: "gym accessories"
  };
  return map[category] || "gym gear";
}

export async function fetchAmazon(category: string) {
  const keysReady = !!(process.env.AMAZON_PAAPI_ACCESS_KEY && process.env.AMAZON_PAAPI_SECRET_KEY && process.env.AMAZON_PAAPI_PARTNER_TAG);
  if (!keysReady) {
    return demoProducts(category).slice(0, 2).map((p) =>
      normalize("amazon", { ...p, category, affiliate_url: p.affiliate_url })
    );
  }

  try {
    const json = await paapiSearchItems({ keywords: keywordsForCategory(category), searchIndex: "All", itemCount: 10 });
    const items = json?.SearchResult?.Items ?? [];
    return items
      .map((it: any) => {
        const title = it?.ItemInfo?.Title?.DisplayValue ?? null;
        const img = it?.Images?.Primary?.Medium?.URL ?? null;
        const amount = it?.Offers?.Listings?.[0]?.Price?.Amount;
        const currency = it?.Offers?.Listings?.[0]?.Price?.Currency || "USD";
        const url = it?.DetailPageURL;
        const brand = it?.ItemInfo?.ByLineInfo?.Brand?.DisplayValue || it?.ItemInfo?.ByLineInfo?.Manufacturer?.DisplayValue || "Amazon";
        const asin = it?.ASIN;
        if (!title || !asin || !url) return null;
        const price_cents = typeof amount === "number" ? Math.round(amount * 100) : null;
        return normalize("amazon", {
          product_type: "affiliate",
          source_id: String(asin),
          title: String(title).slice(0, 150),
          brand,
          category,
          image_url: img,
          price_cents,
          currency,
          rating: null,
          review_count: null,
          affiliate_url: String(url),
          is_active: true
        });
      })
      .filter(Boolean);
  } catch (e) {
    console.error("fetchAmazon failed:", e);
    return demoProducts(category).slice(0, 2).map((p) =>
      normalize("amazon", { ...p, category, affiliate_url: p.affiliate_url })
    );
  }
}
