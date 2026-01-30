import { NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const signature = request.headers.get("stripe-signature");
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!signature || !webhookSecret) {
    return NextResponse.json({ error: "Missing webhook signature." }, { status: 400 });
  }

  const body = await request.text();

  let event;
  try {
    event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
  } catch (error) {
    return NextResponse.json({ error: "Invalid signature." }, { status: 400 });
  }

  switch (event.type) {
    case "checkout.session.completed": {
      const session = event.data.object as any;
      if (session.customer && session.subscription) {
        await prisma.subscription.updateMany({
          where: { stripeCustomerId: session.customer },
          data: {
            stripeSubscriptionId: session.subscription,
            status: "active"
          }
        });
      }
      break;
    }
    case "customer.subscription.created":
    case "customer.subscription.updated": {
      const subscription = event.data.object as any;
      await prisma.subscription.updateMany({
        where: { stripeCustomerId: subscription.customer },
        data: {
          stripeSubscriptionId: subscription.id,
          status: subscription.status,
          currentPeriodEnd: new Date(subscription.current_period_end * 1000)
        }
      });
      break;
    }
    case "customer.subscription.deleted": {
      const subscription = event.data.object as any;
      await prisma.subscription.updateMany({
        where: { stripeCustomerId: subscription.customer },
        data: {
          status: "canceled",
          currentPeriodEnd: new Date(subscription.current_period_end * 1000)
        }
      });
      break;
    }
    default:
      break;
  }

  return NextResponse.json({ received: true });
}
