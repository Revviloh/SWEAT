import { NextResponse } from "next/server";
import { fetchHybrid } from "@/lib/affiliate/hybrid";
import { upsertProducts } from "@/lib/catalog";

export async function GET(req: Request) {
  const secret = new URL(req.url).searchParams.get("secret");
  if (!process.env.CRON_SECRET || secret !== process.env.CRON_SECRET) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const categories = ["Shorts", "Shirts", "Pump Covers", "Belts", "Straps", "Bags"];
  let total = 0;

  for (const c of categories) {
    const items = await fetchHybrid(c);
    await upsertProducts(items);
    total += items.length;
  }

  return NextResponse.json({ ok: true, ingested: total });
}
