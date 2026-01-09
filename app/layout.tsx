import "./globals.css";
import Link from "next/link";
import { brand } from "@/lib/brand";

export const metadata = {
  title: brand.name,
  description: "Curated gym gear from top brands. SWEAT originals coming soon."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-100 text-gray-900">
        <header className="bg-white shadow p-4 flex justify-between items-center sticky top-0 z-50">
          <h1 className="text-2xl font-bold"><Link href="/">{brand.name}</Link></h1>
          <nav className="space-x-6"><Link href="/shop" className="hover:underline">Shop</Link></nav>
        </header>
        {children}
        <footer className="bg-white text-center p-6 mt-10 shadow-inner">
          <p className="text-gray-600">© {new Date().getFullYear()} {brand.name}. All rights reserved.</p>
        </footer>
      </body>
    </html>
  );
}
