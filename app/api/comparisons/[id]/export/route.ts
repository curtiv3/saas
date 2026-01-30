import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { reportToMarkdown } from "@/lib/openapi-diff";

export const runtime = "nodejs";

export async function GET(request: Request, { params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const comparison = await prisma.comparison.findFirst({
    where: {
      id: params.id,
      userId: session.user.id
    }
  });

  if (!comparison) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const markdown = reportToMarkdown(comparison.report as any);

  return new NextResponse(markdown, {
    headers: {
      "Content-Type": "text/markdown",
      "Content-Disposition": `attachment; filename=specguard-report-${comparison.id}.md`
    }
  });
}
