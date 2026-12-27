"use server";
import { cancelAbandoned, checkoutInput, CheckoutError, createOrder, getOrderByToken, isCard, paymentUrl } from "./orders";
import { clientIp, withinLimit } from "./rate-limit";
import { storeUi } from "./store-ui";

export type CheckoutResult = { error: string } | { url: string };
const errors = storeUi.errors;

export async function placeOrder(data: unknown): Promise<CheckoutResult> {
  const input = checkoutInput.safeParse(data);
  if (!input.success) return { error: input.error.issues.some((i) => i.path.includes("email")) ? errors.email : errors.invalid };
  if (!(await withinLimit(`order:${await clientIp()}`, 40, 10))) return { error: errors.busy };
  try {
    await cancelAbandoned();
    const order = await createOrder(input.data);
    const page = `/order/${order.token}`;
    if (!isCard(order.method) || order.paid) return { url: page };
    // The order is already saved, so if the payment page fails the customer can retry from the order page.
    return { url: await paymentUrl(order).catch((error) => (console.error("Payment page failed", error), `${page}?payment=failed`)) };
  } catch (error) {
    if (error instanceof CheckoutError) return { error: error.detail ? `${errors[error.code]} ${error.detail}` : errors[error.code] };
    console.error("Checkout failed", error);
    return { error: errors.failed };
  }
}

export async function payOrder(token: string): Promise<CheckoutResult> {
  const order = await getOrderByToken(token);
  if (!order || order.paid || order.status === "cancelled" || !isCard(order.method)) return { error: storeUi.payFailed };
  try {
    return { url: await paymentUrl(order) };
  } catch (error) {
    console.error("Payment page failed", error);
    return { error: storeUi.payFailed };
  }
}
