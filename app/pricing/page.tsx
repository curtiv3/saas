import Link from "next/link";

const plans = [
  {
    name: "Free",
    price: "$0",
    description: "One comparison to prove value.",
    features: ["1 comparison", "Markdown export", "Email support"],
    cta: "Get started",
    href: "/register"
  },
  {
    name: "Pro",
    price: "$29",
    description: "Unlimited comparisons for growing teams.",
    features: ["Unlimited comparisons", "Priority support", "Export anytime"],
    cta: "Upgrade",
    href: "/dashboard"
  }
];

export default function PricingPage() {
  return (
    <div className="space-y-10">
      <header className="space-y-3 text-center">
        <h1 className="text-4xl font-semibold text-white">Simple, transparent pricing</h1>
        <p className="text-slate-300">Compare OpenAPI specs with confidence.</p>
      </header>

      <div className="grid gap-6 md:grid-cols-2">
        {plans.map((plan) => (
          <div key={plan.name} className="rounded-2xl border border-slate-800 bg-slate-900/60 p-8">
            <h2 className="text-2xl font-semibold text-white">{plan.name}</h2>
            <p className="mt-2 text-3xl font-bold text-white">
              {plan.price}
              <span className="text-base font-medium text-slate-400">/month</span>
            </p>
            <p className="mt-2 text-slate-300">{plan.description}</p>
            <ul className="mt-6 space-y-2 text-sm text-slate-300">
              {plan.features.map((feature) => (
                <li key={feature}>• {feature}</li>
              ))}
            </ul>
            <Link
              href={plan.href}
              className="mt-6 inline-flex rounded bg-indigo-500 px-4 py-2 text-white"
            >
              {plan.cta}
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
