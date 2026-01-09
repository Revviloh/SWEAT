import { NextResponse } from "next/server";
import { supabaseServer } from "@/lib/supabase";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const category = searchParams.get("category");
  const limit = Math.min(Number(searchParams.get("limit") || 30), 100);

  const sb = supabaseServer();
  let q = sb.from("products").select("*").eq("is_active", true).order("updated_at", { ascending: false }).limit(limit);
  if (category && category !== "All") q = q.eq("category", category);

  const { data, error } = await q;
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ products: data });
}
