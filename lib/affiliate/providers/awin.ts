import { parse } from "csv-parse/sync";
import { normalize } from "@/lib/affiliate/normalize";
import { demoProducts } from "@/lib/catalog";

const AWIN_FEED_LIST = (apiKey: string) => `https://productdata.awin.com/datafeed/list/apikey/${apiKey}`;

export async function fetchAwin(category: string) {
  const token = process.env.AWIN_API_TOKEN;
  const feedKey = process.env.AWIN_PRODUCTDATA_API_KEY;

  if (!token || !feedKey) {
    return demoProducts(category).slice(1, 3).map((p) => normalize("awin", { ...p, category, affiliate_url: p.affiliate_url }));
  }

  try {
    const listRes = await fetch(AWIN_FEED_LIST(feedKey), { headers: { Authorization: `Bearer ${token}`, Accept: "text/csv" }, cache: "no-store" });
    if (!listRes.ok) throw new Error(`Awin feed list ${listRes.status}`);

    const listCsv = await listRes.text();
    const feedRows = parse(listCsv, { columns: true, skip_empty_lines: true });

    const picked = feedRows
      .map((r: any) => ({ url: r.downloadUrl || r.download_url || r.url || r.URL || "" }))
      .find((x: any) => x.url)?.url;

    if (!picked) return [];

    const feedRes = await fetch(picked, { cache: "no-store" });
    if (!feedRes.ok) throw new Error(`Awin feed download ${feedRes.status}`);

    const feedCsv = await feedRes.text();
    const products = parse(feedCsv, { columns: true, skip_empty_lines: true });

    const normalized = products
      .slice(0, 200)
      .map((p: any) => {
        const title = p.product_name || p.productName || p.title || p.aw_product_name || p.name;
        const img = p.image_url || p.imageURL || p.aw_image_url || p.image || p.img;
        const priceStr = p.search_price || p.price || p.aw_price || p.display_price || "";
        const brand = p.brand_name || p.brand || p.manufacturer || null;
        const link = p.aw_deep_link || p.deep_link || p.url || p.product_url || p.aw_product_url;

        const price = Number(String(priceStr).replace(/[^0-9.]/g, ""));
        const price_cents = Number.isFinite(price) ? Math.round(price * 100) : null;

        const source_id = String(p.aw_product_id || p.product_id || p.id || title).slice(0, 60);
        if (!title || !link) return null;

        return normalize("awin", {
          product_type: "affiliate",
          source_id,
          title: String(title).slice(0, 150),
          brand,
          category,
          image_url: img || null,
          price_cents,
          currency: "USD",
          rating: null,
          review_count: null,
          affiliate_url: String(link),
          is_active: true
        });
      })
      .filter(Boolean);

    return normalized;
  } catch (e) {
    console.error("fetchAwin failed:", e);
    return demoProducts(category).slice(1, 3).map((p) => normalize("awin", { ...p, category, affiliate_url: p.affiliate_url }));
  }
}
