import { prisma } from "@/lib/prisma";

export async function hasActiveSubscription(userId: string) {
  const subscription = await prisma.subscription.findUnique({
    where: { userId }
  });
  if (!subscription) return false;
  return subscription.status === "active" || subscription.status === "trialing";
}

export async function remainingFreeComparisons(userId: string) {
  const count = await prisma.comparison.count({
    where: { userId }
  });
  return Math.max(0, 1 - count);
}
