import "server-only";
import Stripe from "stripe";
import { config } from "@/config";
import { siteUrl } from "../site-url";
import { storeUi } from "../store-ui";
import { PAYMENT_MINUTES, type PaymentProvider } from "./types";

export const stripeClient = () => new Stripe(process.env.STRIPE_SECRET_KEY!, { timeout: 15_000 });

export const stripe: PaymentProvider = {
  ready: () => Boolean(process.env.STRIPE_SECRET_KEY && process.env.STRIPE_WEBHOOK_SECRET),
  async start(order) {
    const session = await stripeClient().checkout.sessions.create({
      mode: "payment",
      customer_email: order.customer.email,
      client_reference_id: String(order.id),
      line_items: [{
        quantity: 1,
        price_data: { currency: order.currency.toLowerCase(), unit_amount: order.total, product_data: { name: `${storeUi.order} ${order.id}` } },
      }],
      locale: config.locale === "ar" ? "ar" : "auto",
      expires_at: Math.floor(Date.now() / 1000) + PAYMENT_MINUTES * 60,
      success_url: `${siteUrl}/order/${order.token}`,
      cancel_url: `${siteUrl}/order/${order.token}`,
    });
    if (!session.url) throw new Error("Stripe returned no payment page");
    return { ref: session.id, url: session.url };
  },
};
