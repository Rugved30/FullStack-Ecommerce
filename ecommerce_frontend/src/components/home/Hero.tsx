import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="bg-gradient-to-r from-indigo-600 to-blue-600 text-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between px-6 py-24 md:flex-row">

        <div className="max-w-xl">

          <h1 className="text-5xl font-extrabold leading-tight">
            Shop Smarter,
            <br />
            Live Better.
          </h1>

          <p className="mt-6 text-lg text-indigo-100">
            Discover thousands of products with amazing deals,
            secure checkout and lightning-fast delivery.
          </p>

          <Link
            href="/products"
            className="mt-8 inline-block rounded-lg bg-white px-6 py-3 font-semibold text-indigo-600 transition hover:scale-105"
          >
            Shop Now
          </Link>

        </div>

        <Image
            src="/hero-shopping.png"
            alt="Shopping"
            width={500}
            height={500}
        />

      </div>
    </section>
  );
}