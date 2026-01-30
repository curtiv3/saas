import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function ResultsPage({ params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    redirect("/login");
  }

  const comparison = await prisma.comparison.findFirst({
    where: { id: params.id, userId: session.user.id }
  });

  if (!comparison) {
    redirect("/dashboard");
  }

  const report = comparison.report as any;

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <Link href="/dashboard" className="text-sm text-indigo-400">
          ← Back to dashboard
        </Link>
        <h1 className="text-3xl font-semibold text-white">Comparison report</h1>
        <p className="text-slate-300">Review breaking changes and export a Markdown summary.</p>
      </header>

      <section className="grid gap-4 md:grid-cols-4">
        {[
          { label: "Added", value: report.summary.added },
          { label: "Removed", value: report.summary.removed },
          { label: "Type changes", value: report.summary.typeChanged },
          { label: "Breaking", value: report.summary.breaking }
        ].map((item) => (
          <div key={item.label} className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
            <p className="text-sm text-slate-400">{item.label}</p>
            <p className="text-2xl font-semibold text-white">{item.value}</p>
          </div>
        ))}
      </section>

      <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-xl font-semibold text-white">Detailed diff</h2>
          <a
            href={`/api/comparisons/${comparison.id}/export`}
            className="rounded bg-indigo-500 px-4 py-2 text-white"
          >
            Export Markdown
          </a>
        </div>
        <div className="mt-4 overflow-x-auto">
          {report.diffs.length === 0 ? (
            <p className="text-sm text-slate-400">No changes detected between the two specs.</p>
          ) : (
            <table className="w-full text-left text-sm text-slate-300">
              <thead className="text-xs uppercase text-slate-500">
                <tr>
                  <th className="py-2">Change</th>
                  <th className="py-2">Path</th>
                  <th className="py-2">Details</th>
                  <th className="py-2">Breaking</th>
                </tr>
              </thead>
              <tbody>
                {report.diffs.map((diff: any) => (
                  <tr key={diff.path} className="border-t border-slate-800">
                    <td className="py-2 capitalize">{diff.changeType.replace("_", " ")}</td>
                    <td className="py-2 font-mono text-xs text-slate-200">{diff.path}</td>
                    <td className="py-2 text-xs">
                      {diff.changeType === "type_changed"
                        ? `${diff.beforeType} → ${diff.afterType}`
                        : diff.changeType === "removed"
                          ? diff.beforeType
                          : diff.afterType}
                    </td>
                    <td
                      className={`py-2 text-xs ${
                        diff.breaking ? "text-red-400" : "text-emerald-400"
                      }`}
                    >
                      {diff.breaking ? "Yes" : "No"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </section>
    </div>
  );
}
