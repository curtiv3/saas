import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { validateFile } from "@/lib/uploads";
import { diffOpenApi } from "@/lib/openapi-diff";
import { prisma } from "@/lib/prisma";
import { hasActiveSubscription, remainingFreeComparisons } from "@/lib/subscription";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const formData = await request.formData();
    const baseline = formData.get("baseline") as File | null;
    const comparison = formData.get("comparison") as File | null;

    if (!baseline || !comparison) {
      return NextResponse.json({ error: "Both files are required." }, { status: 400 });
    }

    const baselineCheck = validateFile(baseline);
    const comparisonCheck = validateFile(comparison);
    if (!baselineCheck.ok || !comparisonCheck.ok) {
      return NextResponse.json({
        error: baselineCheck.ok ? comparisonCheck.error : baselineCheck.error
      }, { status: 400 });
    }

    const hasSubscription = await hasActiveSubscription(session.user.id);
    if (!hasSubscription) {
      const remaining = await remainingFreeComparisons(session.user.id);
      if (remaining <= 0) {
        return NextResponse.json({ error: "Upgrade required." }, { status: 402 });
      }
    }

    const baselineText = await baseline.text();
    const comparisonText = await comparison.text();

    let report;
    try {
      report = diffOpenApi(baselineText, comparisonText);
    } catch (error) {
      return NextResponse.json({ error: "Unable to parse OpenAPI files." }, { status: 400 });
    }

    const record = await prisma.comparison.create({
      data: {
        userId: session.user.id,
        baselineSpec: baselineText,
        newSpec: comparisonText,
        report
      }
    });

    return NextResponse.json({ id: record.id });
  } catch (error) {
    return NextResponse.json({ error: "Comparison failed." }, { status: 500 });
  }
}
