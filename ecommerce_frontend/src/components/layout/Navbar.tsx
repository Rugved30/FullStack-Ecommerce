"use client";

import Link from "next/link";
import { Search, ShoppingCart, User } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md">
      <div className="mx-auto flex h-16 max-w-screen-2xl items-center justify-between px-6">

        {/* Logo */}
        <Link href="/" className="text-2xl font-bold text-indigo-600">
          <div className="flex items-center gap-2">

            🛒

            ShopEase

          </div>
        </Link>

        {/* Search */}
        <div className="hidden w-1/2 items-center rounded-lg border px-3 md:flex">
          <Search className="h-5 w-5 text-gray-500" />

          <input
            type="text"
            placeholder="Search products..."
            className="w-full bg-transparent px-2 py-2 outline-none"
          />
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-8">

          <Link
            href="/products"
            className="text-gray-700 transition hover:text-indigo-600"
          >
            Products
          </Link>

          <Link
            href="/cart"
            className="relative"
          >
            <ShoppingCart className="h-6 w-6" />

            <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs text-white">
              {0}
            </span>

          </Link>

          <Link href="/login">

            <User className="h-6 w-6 transition hover:text-indigo-600" />

          </Link>

        </div>

      </div>
    </nav>
  );
}