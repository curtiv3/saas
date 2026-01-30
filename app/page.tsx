import Link from "next/link";

export default function HomePage() {
  return (
    <div className="space-y-16">
      <section className="rounded-3xl border border-slate-800 bg-slate-900/60 p-10">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-6">
            <p className="text-sm uppercase tracking-[0.3em] text-slate-400">API Change Radar</p>
            <h1 className="text-4xl font-semibold text-white lg:text-5xl">
              Catch breaking OpenAPI changes before your customers do.
            </h1>
            <p className="text-lg text-slate-300">
              SpecGuard compares two OpenAPI specs and delivers a clear, human-readable diff of
              added fields, removed fields, and breaking type changes.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/register" className="rounded bg-indigo-500 px-5 py-3 text-white">
                Start free comparison
              </Link>
              <Link href="/pricing" className="rounded border border-slate-700 px-5 py-3 text-slate-200">
                View pricing
              </Link>
            </div>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-950 p-6 text-sm text-slate-300">
            <p className="mb-4 text-xs uppercase text-slate-500">Example breaking alert</p>
            <div className="space-y-3">
              <div className="rounded border border-slate-800 bg-slate-900/80 p-3">
                <p className="text-red-400">Removed field</p>
                <p className="text-slate-200">components.schemas.Invoice.status</p>
              </div>
              <div className="rounded border border-slate-800 bg-slate-900/80 p-3">
                <p className="text-yellow-300">Type change</p>
                <p className="text-slate-200">components.schemas.Payment.amount: integer → string</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        {[
          {
            title: "Upload two OpenAPI files",
            description: "Drag-and-drop your baseline spec and the updated spec."
          },
          {
            title: "Instant diff & summary",
            description: "We classify added vs. removed fields and highlight breaking changes."
          },
          {
            title: "Export as Markdown",
            description: "Share a clean report with engineering or customer success."
          }
        ].map((item) => (
          <div key={item.title} className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6">
            <h3 className="text-lg font-semibold text-white">{item.title}</h3>
            <p className="mt-2 text-slate-300">{item.description}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
