import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import DashboardForm from "@/components/DashboardForm";
import UpgradeButton from "@/components/UpgradeButton";
import Link from "next/link";
import { hasActiveSubscription, remainingFreeComparisons } from "@/lib/subscription";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    redirect("/login");
  }

  const comparisons = await prisma.comparison.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: "desc" },
    take: 5
  });

  const hasSubscription = await hasActiveSubscription(session.user.id);
  const remainingFree = await remainingFreeComparisons(session.user.id);

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold text-white">Dashboard</h1>
        <p className="text-slate-300">Upload two OpenAPI specs and get a breaking-change report.</p>
      </header>

      <DashboardForm remainingFree={remainingFree} hasSubscription={hasSubscription} />

      {!hasSubscription && (
        <section className="space-y-4" id="upgrade">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
            <h2 className="text-xl font-semibold text-white">Upgrade to Pro</h2>
            <p className="mt-2 text-slate-300">
              Unlock unlimited comparisons and priority support.
            </p>
            <div className="mt-4">
              <UpgradeButton />
            </div>
          </div>
        </section>
      )}

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-white">Recent comparisons</h2>
        {comparisons.length === 0 ? (
          <p className="text-slate-400">No comparisons yet. Upload your first spec pair above.</p>
        ) : (
          <div className="space-y-3">
            {comparisons.map((comparison) => (
              <Link
                key={comparison.id}
                href={`/results/${comparison.id}`}
                className="block rounded-xl border border-slate-800 bg-slate-900/60 p-4 text-slate-300 hover:border-slate-700"
              >
                <div className="flex items-center justify-between">
                  <span>Comparison {comparison.id.slice(0, 6)}</span>
                  <span className="text-xs text-slate-500">
                    {comparison.createdAt.toLocaleString()}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
