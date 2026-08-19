import {
    Laptop,
    Shirt,
    Watch,
    Smartphone
} from "lucide-react";

const categories = [
    { icon: Laptop, name: "Electronics" },
    { icon: Shirt, name: "Fashion" },
    { icon: Watch, name: "Watches" },
    { icon: Smartphone, name: "Mobiles" },
];

export default function CategorySection() {
    return (
        <section className="max-w-7xl mx-auto py-20 px-6">

            <h2 className="text-3xl font-bold mb-10">
                Shop by Category
            </h2>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

                {categories.map((category) => {

                    const Icon = category.icon;

                    return (
                        <div
                            key={category.name}
                            className="rounded-2xl bg-white shadow hover:shadow-xl transition p-8 text-center cursor-pointer"
                        >
                            <Icon
                                size={40}
                                className="mx-auto mb-4 text-indigo-600"
                            />

                            <h3 className="font-semibold">
                                {category.name}
                            </h3>

                        </div>
                    );
                })}

            </div>

        </section>
    );
}