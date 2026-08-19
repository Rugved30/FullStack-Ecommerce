import {
    Truck,
    ShieldCheck,
    RefreshCcw,
    Headphones
} from "lucide-react";

const items = [
    {
        icon: Truck,
        title: "Fast Delivery",
        desc: "Delivered within 24-48 hours."
    },
    {
        icon: ShieldCheck,
        title: "Secure Payments",
        desc: "100% safe checkout."
    },
    {
        icon: RefreshCcw,
        title: "Easy Returns",
        desc: "7-day return policy."
    },
    {
        icon: Headphones,
        title: "24x7 Support",
        desc: "We're always here."
    }
];

export default function WhyChooseUs() {

    return (

        <section className="bg-white py-20">

            <div className="max-w-7xl mx-auto px-6">

                <h2 className="text-3xl font-bold mb-10">
                    Why Shop With Us
                </h2>

                <div className="grid md:grid-cols-4 gap-8">

                    {items.map((item) => {

                        const Icon = item.icon;

                        return (

                            <div
                                key={item.title}
                                className="text-center"
                            >

                                <Icon
                                    size={50}
                                    className="mx-auto text-indigo-600 mb-4"
                                />

                                <h3 className="font-semibold text-lg">
                                    {item.title}
                                </h3>

                                <p className="text-gray-500 mt-2">
                                    {item.desc}
                                </p>

                            </div>

                        );

                    })}

                </div>

            </div>

        </section>

    );

}