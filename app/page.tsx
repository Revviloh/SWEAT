import Link from "next/link";
import { brand } from "@/lib/brand";

export default function Home() {
  return (
    <section className="p-10 text-center bg-[url('https://images.unsplash.com/photo-1558611848-73f7eb4001a1?auto=format&fit=crop&w=2400&q=60')] bg-cover bg-center text-white min-h-[70vh] flex flex-col items-center justify-center">
      <h2 className="text-5xl font-bold drop-shadow-lg mb-4">Elite Gym Gear Curated for You</h2>
      <p className="text-lg drop-shadow-lg max-w-2xl">Hybrid affiliate products + AI-ready recommendations — built to add {brand.name} original apparel later.</p>
      <Link href="/shop" className="mt-6 px-8 py-3 bg-black/70 rounded-xl text-white text-lg hover:bg-black/90">Shop Now</Link>
      <p className="mt-6 text-sm text-white/90 max-w-2xl">Affiliate items click out to the brand/Amazon checkout. {brand.name} originals coming soon.</p>
    </section>
  );
}
