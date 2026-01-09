import { signPaapiRequest } from "@/lib/amazon/sigv4";

function requireEnv(name: string) {
  const v = process.env[name];
  if (!v) throw new Error(`Missing env var: ${name}`);
  return v;
}

export async function paapiSearchItems(input: { keywords: string; searchIndex?: string; itemCount?: number }) {
  const accessKeyId = requireEnv("AMAZON_PAAPI_ACCESS_KEY");
  const secretAccessKey = requireEnv("AMAZON_PAAPI_SECRET_KEY");
  const partnerTag = requireEnv("AMAZON_PAAPI_PARTNER_TAG");

  const host = process.env.AMAZON_PAAPI_HOST || "webservices.amazon.com";
  const region = process.env.AMAZON_PAAPI_REGION || "us-east-1";
  const marketplace = process.env.AMAZON_PAAPI_MARKETPLACE || "www.amazon.com";

  const path = "/paapi5/searchitems";
  const url = `https://${host}${path}`;

  const bodyObj = {
    Keywords: input.keywords,
    SearchIndex: input.searchIndex || "All",
    ItemCount: Math.min(input.itemCount ?? 10, 10),
    Marketplace: marketplace,
    PartnerTag: partnerTag,
    PartnerType: "Associates",
    Resources: ["Images.Primary.Medium", "ItemInfo.Title", "ItemInfo.ByLineInfo", "Offers.Listings.Price"]
  };

  const body = JSON.stringify(bodyObj);
  const target = "com.amazon.paapi5.v1.ProductAdvertisingAPIv1.SearchItems";

  const signed = signPaapiRequest({ accessKeyId, secretAccessKey, region, host, method: "POST", path, target, body });

  const res = await fetch(url, { method: "POST", headers: signed.headers, body, cache: "no-store" });
  const text = await res.text();
  if (!res.ok) throw new Error(`PA-API error ${res.status}: ${text}`);
  return JSON.parse(text);
}
