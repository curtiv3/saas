import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { stripe } from "@/lib/stripe";

export const runtime = "nodejs";

export async function POST() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id || !session.user.email) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const user = await prisma.user.findUnique({
    where: { id: session.user.id }
  });

  if (!user) {
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  }

  let subscription = await prisma.subscription.findUnique({
    where: { userId: user.id }
  });

  if (!subscription?.stripeCustomerId) {
    const customer = await stripe.customers.create({
      email: user.email,
      name: user.name ?? undefined
    });
    subscription = await prisma.subscription.upsert({
      where: { userId: user.id },
      update: { stripeCustomerId: customer.id },
      create: {
        userId: user.id,
        status: "incomplete",
        stripeCustomerId: customer.id
      }
    });
  }

  const priceId = process.env.STRIPE_PRICE_ID;
  if (!priceId) {
    return NextResponse.json({ error: "Stripe price is not configured." }, { status: 500 });
  }

  const baseUrl = process.env.NEXTAUTH_URL ?? "http://localhost:3000";

  const checkout = await stripe.checkout.sessions.create({
    mode: "subscription",
    customer: subscription.stripeCustomerId ?? undefined,
    line_items: [{ price: priceId, quantity: 1 }],
    success_url: `${baseUrl}/dashboard?success=1`,
    cancel_url: `${baseUrl}/dashboard?canceled=1`,
    allow_promotion_codes: true
  });

  if (!checkout.url) {
    return NextResponse.json({ error: "Unable to start checkout." }, { status: 500 });
  }

  return NextResponse.json({ url: checkout.url });
}
