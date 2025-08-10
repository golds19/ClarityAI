import React from "react";
import Link from "next/link";

type PriceType = {
  name: string;
  price: number;
  description: string;
  items: string[];
  id: string;
  paymentLink: string;
  priceId: string;
};

const plans: PriceType[] = [
  {
    id: "free",
    name: "Free tier",
    description: "Free tier for starter",
    price: 0,
    paymentLink: "",
    priceId: "",
    items: ["5 PDF summaries for free"],
  },
  {
    id: "basic",
    name: "Basic",
    description: "Basic plan for everyone",
    price: 9,
    paymentLink: "",
    priceId: "",
    items: [
      "30 PDF summaries per month",
      "Standard processing speed",
      "Email support",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    description: "Pro plan for everyone",
    price: 19,
    paymentLink: "",
    priceId: "",
    items: [
      "Unlimited PDF summaries",
      "Priority Processing",
      "Markdown Export",
    ],
  },
];

const PricingCard = ({
  name,
  description,
  price,
  items,
  id,
  paymentLink,
}: PriceType) => {
  const isPro = id === "pro"; // Highlight Pro plan
  return (
    <div
      className={`relative w-full max-w-lg transition-transform hover:scale-105 ${
        isPro ? "border-2 border-yellow-500 shadow-lg bg-yellow-50" : "border border-gray-500/20"
      } rounded-3xl`}
    >
      <div className="flex flex-col h-full gap-4 lg:gap-8 z-10 p-8">
        <div className="flex justify-between items-center gap-4">
          <div>
            <p className="text-lg lg:text-xl font-bold capitalize">{name}</p>
            <p className="text-base-content/80 mt-2">{description}</p>
          </div>
        </div>

        <div>
          <p className="text-3xl font-bold">${price}</p>
        </div>

        <ul className="flex flex-col items-center gap-2">
          {items.map((item, idx) => (
            <li key={idx} className="text-gray-700">
              {item}
            </li>
          ))}
        </ul>

        <div className="mt-4">
          <Link
            href={paymentLink || "#"}
            className={`px-6 py-2 rounded-lg font-semibold items-center justify-center ${
              isPro
                ? "bg-yellow-500 text-white hover:bg-yellow-600"
                : "bg-gray-800 text-white hover:bg-gray-900"
            }`}
          >
            Buy Now
          </Link>
        </div>
      </div>
    </div>
  );
};


export default function PricingSection() {
    return (
      <section className="py-12 lg:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-4">
          <h2 className="text-2xl font-bold text-center mb-12 text-rose-600">Pricing</h2>
  
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 justify-items-center">
            {plans.map((plan) => (
              <PricingCard key={plan.id} {...plan} />
            ))}
          </div>
        </div>
      </section>
    );
  }
  
