import { adminUi } from "./admin-ui";
import { storeUi } from "./store-ui";

export const adminNav = [
  { href: "/admin/orders", label: storeUi.orders },
  { href: "/admin/products", label: storeUi.products },
  { href: "/admin/leads", label: adminUi.leads },
  { href: "/admin/content", label: adminUi.content },
  { href: "/admin/account", label: adminUi.account },
];
