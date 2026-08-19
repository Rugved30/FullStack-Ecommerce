import Link from "next/link";
import { ShoppingCart, Eye } from "lucide-react";
import { Product } from "../types/product";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const image =
    product.images.length > 0
      ? product.images[0].downloadUrl
      : "/images/no-image.png";

  return (
    <div className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">

      {/* Product Image */}
      <div className="relative h-64 overflow-hidden bg-gray-100">

        <img
          src={image}
          alt={product.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />

        <span className="absolute left-4 top-4 rounded-full bg-indigo-600 px-3 py-1 text-xs font-semibold text-white">
          {product.category.name}
        </span>

      </div>

      <div className="space-y-3 p-5">

        <div>

          <h2 className="line-clamp-1 text-xl font-bold">
            {product.name}
          </h2>

          <p className="text-sm text-gray-500">
            {product.brand}
          </p>

        </div>

        <p className="line-clamp-2 text-sm text-gray-600">
          {product.description}
        </p>

        <div className="flex items-center justify-between">

          <div>

            <h3 className="text-2xl font-bold text-indigo-600">
              ₹{product.price}
            </h3>

            <p
              className={`text-sm ${
                product.inventory > 0
                  ? "text-green-600"
                  : "text-red-500"
              }`}
            >
              {product.inventory > 0
                ? `${product.inventory} In Stock`
                : "Out of Stock"}
            </p>

          </div>

        </div>

        <div className="flex gap-3">

          <Link
            href={`/products/${product.id}`}
            className="flex flex-1 items-center justify-center gap-2 rounded-lg border py-2 transition hover:bg-gray-100"
          >
            <Eye size={18} />
            View
          </Link>

          <button
            className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-indigo-600 py-2 text-white transition hover:bg-indigo-700"
          >
            <ShoppingCart size={18} />
            Add
          </button>

        </div>

      </div>

    </div>
  );
}