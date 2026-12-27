import type { Order } from "../orders";

export type PaymentSession = { ref: string; url: string };

export type PaymentProvider = {
  /** False until the client's keys are in .env, which hides the method at checkout. */
  ready: () => boolean;
  /** Opens a hosted payment page. Card numbers never touch this site. */
  start: (order: Order) => Promise<PaymentSession>;
};

/** How long a customer has to pay before the items go back to stock. */
export const PAYMENT_MINUTES = 60;
