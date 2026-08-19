"use client";

import { useEffect, useState } from "react";


import { Product } from "../../types/product";
import { getAllProducts } from "../../api/productApi";
import ProductCard from "../../components/ProductCart";

export default function ProductsPage() {

    const [products, setProducts] = useState<Product[]>([]);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        const fetchProducts = async () => {

            try {

                const response = await getAllProducts();

                setProducts(response.data);

            } catch (error) {

                console.error(error);

            } finally {

                setLoading(false);

            }

        };

        fetchProducts();

    }, []);

    if (loading) {

        return (
            <h1 className="text-center mt-10">
                Loading...
            </h1>
        );

    }

    return (
        <main className="min-h-screen bg-slate-100">

            <div className="mx-auto max-w-7xl px-6 py-10">

                <div className="mb-8">

                    <h1 className="text-4xl font-bold">
                        Products
                    </h1>

                    <p className="mt-2 text-gray-500">
                        Browse our latest collection
                    </p>

                </div>

                <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

                    {products.map((product) => (
                        <ProductCard
                            key={product.id}
                            product={product}
                        />
                    ))}

                </div>

            </div>

        </main>
    );

}