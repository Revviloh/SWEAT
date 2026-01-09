import { NextResponse } from "next/server";
import { supabaseServer } from "@/lib/supabase";

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const category = body.category ?? "All";

  const sb = supabaseServer();
  let q = sb.from("products").select("*").eq("is_active", true).order("updated_at", { ascending: false }).limit(6);
  if (category !== "All") q = q.eq("category", category);

  const { data, error } = await q;
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ recommendations: data });
}
