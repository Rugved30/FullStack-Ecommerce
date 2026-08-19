"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

import { getProductById } from "@/api/productApi";
import { Product } from "@/types/product";
import Image from "next/image";

export default function ProductDetailsPage() {

    const params = useParams();

    const [product, setProduct] = useState<Product>();

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        const fetchProduct = async () => {

            try {

                const response = await getProductById(
                    Number(params.id)
                );

                setProduct(response.data);

            } finally {

                setLoading(false);

            }

        };

        fetchProduct();

    }, [params.id]);

    if (loading) {
        return <h1 className="text-center mt-20">Loading...</h1>;
    }

    if (!product) {
        return <h1 className="text-center mt-20">Product not found</h1>;
    }

    return (

        <div className="mx-auto max-w-7xl px-8 py-16">

            <div className="grid gap-10 md:grid-cols-2">

                <div>

                    <Image
                        src={
                            product.images.length > 0
                                ? product.images[0].downloadUrl
                                : "/images/no-image.png"
                        }
                        alt={product.name}
                        className="h-[500px] w-full rounded-xl object-cover"
                    />

                </div>

                <div>

                    <h1 className="text-5xl font-bold">

                        {product.name}

                    </h1>

                    <p className="mt-3 text-xl text-gray-500">

                        {product.brand}

                    </p>

                    <p className="mt-6 text-4xl font-bold text-indigo-600">

                        ₹ {product.price}

                    </p>

                    <p className="mt-8 leading-8">

                        {product.description}

                    </p>

                    <button className="mt-10 rounded-lg bg-indigo-600 px-8 py-4 text-white hover:bg-indigo-700">

                        Add To Cart

                    </button>

                </div>

            </div>

        </div>

    );

}