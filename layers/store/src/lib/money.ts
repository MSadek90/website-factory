import { config } from "@/config";

const formatter = new Intl.NumberFormat(config.locale === "ar" ? "ar-EG-u-nu-latn" : "en", {
  style: "currency",
  currency: config.currency,
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

/** Money is stored as whole piastres/cents, so sums never pick up rounding errors. */
export const formatMoney = (minor: number) => formatter.format(minor / 100);
export const toMinor = (major: number) => Math.round(major * 100);

export function shippingFor(subtotal: number, rule: { fee: number; freeOver: number }) {
  return rule.freeOver > 0 && subtotal >= toMinor(rule.freeOver) ? 0 : toMinor(rule.fee);
}
