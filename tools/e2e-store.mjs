// Drives a running store through a real browser: buying, paying, stock, admin and security checks.
// Needs Playwright, a database that may be written to, and the settings listed in tools/README.md.
import assert from "node:assert/strict";
import { createHmac, randomUUID } from "node:crypto";
import { createServer } from "node:http";
import { createRequire } from "node:module";
import { join, resolve } from "node:path";

const site = resolve(process.argv[2] ?? "sites/example-store");
const shots = process.env.SHOTS;
process.loadEnvFile(join(site, ".env"));
const fromSite = createRequire(join(site, "package.json"));
const { chromium } = createRequire(import.meta.url)("playwright");
const sql = fromSite("postgres").default(process.env.DATABASE_URL, { max: 2, prepare: false });
const Stripe = fromSite("stripe").default ?? fromSite("stripe");
const base = process.env.NEXT_PUBLIC_SITE_URL;

let passed = 0;
async function test(name, run) {
  await run();
  passed++;
  console.log(`ok  ${name}`);
}

// A stand-in for Paymob
const intentions = [];
let paymobDown = false;
const paymob = createServer(async (req, res) => {
  let body = "";
  for await (const chunk of req) body += chunk;
  if (req.url.startsWith("/unifiedcheckout")) return res.end("<h1>Paymob page</h1>");
  if (paymobDown) return res.writeHead(500).end("down");
  intentions.push({ auth: req.headers.authorization, ...JSON.parse(body) });
  res.setHeader("content-type", "application/json");
  res.end(JSON.stringify({ client_secret: "cs_1", intention_order_id: 9000 + intentions.length }));
}).listen(3199);

const paymobCallback = async (changes = {}, { key = process.env.PAYMOB_HMAC_SECRET } = {}) => {
  const t = {
    amount_cents: 1, created_at: "2026-01-01T00:00:00", currency: "EGP", error_occured: false, has_parent_transaction: false, id: 55, integration_id: 11, is_3d_secure: true, is_auth: false,
    is_capture: false, is_refunded: false, is_standalone_payment: true, is_voided: false, order: { id: 1 }, owner: 7, pending: false, source_data: { pan: "2346", sub_type: "MasterCard", type: "card" }, success: true, ...changes,
  };
  const signed = [t.amount_cents, t.created_at, t.currency, t.error_occured, t.has_parent_transaction, t.id, t.integration_id, t.is_3d_secure, t.is_auth, t.is_capture, t.is_refunded, t.is_standalone_payment, t.is_voided, t.order.id, t.owner, t.pending, t.source_data.pan, t.source_data.sub_type, t.source_data.type, t.success].join("");
  const hmac = createHmac("sha512", key).update(signed).digest("hex");
  return fetch(`${base}/api/webhooks/paymob?hmac=${hmac}`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ type: "TRANSACTION", obj: t }) });
};

const browser = await chromium.launch();
const errors = [];
const newPage = async (viewport = { width: 1280, height: 900 }) => {
  const page = await (await browser.newContext({ viewport })).newPage();
  page.setDefaultTimeout(8000);
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => m.type() === "error" && !m.text().includes("404") && errors.push(m.text()));
  return page;
};
const shot = (page, name) => shots && page.screenshot({ path: join(shots, `${name}.png`), fullPage: true });
const stockOf = async (slug) => (await sql`select stock from products where slug = ${slug}`)[0].stock;
const lastOrder = async () => (await sql`select * from orders order by id desc limit 1`)[0];

async function buy(page, slug, method, { quantity = 1 } = {}) {
  await page.goto(`${base}/product/${slug}`);
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  for (let i = 1; i < quantity; i++) await page.getByRole("button", { name: "الكمية +1" }).click();
  await page.getByRole("button", { name: "أضف إلى السلة" }).click();
  await page.getByRole("link", { name: "افتح السلة" }).click();
  await page.getByRole("link", { name: "أكمل الطلب" }).click();
  await page.waitForURL("**/checkout");
  await page.locator(`input[value=${method}]`).check();
  await page.locator("[name=name]").fill("منى أحمد");
  await page.locator("[name=phone]").fill("01012345678");
  await page.locator("[name=city]").fill("القاهرة");
  await page.locator("[name=address]").fill("شارع 9، عمارة 4");
  if (await page.locator("[name=email]").count()) await page.locator("[name=email]").fill("mona@test.dev");
}
const place = (page) => page.getByRole("button", { name: "أكّد الطلب" }).click();

try {
  await sql`delete from rate_limits`;
  await sql`update products set stock = 24 where slug = 'striped-mug'`;
  await sql`update products set stock = 3, price = 42000 where slug = 'clay-vase'`;
  await sql`update products set stock = 6 where slug = 'globe-lamp'`;
  const page = await newPage();

  await test("options must be chosen, and are kept in the cart", async () => {
    await page.goto(`${base}/product/linen-cushion`);
    await page.getByRole("button", { name: "أضف إلى السلة" }).click();
    assert.equal(await page.evaluate(() => localStorage.getItem("cart")), null);
    await page.getByText("60 × 60").click();
    await page.getByText("رمادي", { exact: true }).click();
    await page.getByRole("button", { name: "أضف إلى السلة" }).click();
    await page.getByRole("link", { name: "افتح السلة" }).click();
    await page.getByText("المقاس: 60 × 60").waitFor();
    await shot(page, "cart");
    await page.getByRole("button", { name: /^احذف/ }).click();
    await page.getByText("السلة فارغة").waitFor();
  });

  await test("cash on delivery saves the order and takes the stock", async () => {
    await buy(page, "striped-mug", "cod", { quantity: 2 });
    await shot(page, "checkout");
    await place(page);
    await page.waitForURL("**/order/**");
    await page.getByRole("heading", { name: "وصلنا طلبك" }).waitFor();
    await shot(page, "order");
    const order = await lastOrder();
    assert.deepEqual([order.subtotal, order.shipping, order.total, order.method, order.paid], [36000, 5000, 41000, "cod", false]);
    assert.equal(await stockOf("striped-mug"), 22);
    assert.equal(await page.evaluate(() => localStorage.getItem("cart")), "[]");
  });

  await test("a price that changed during checkout is shown before charging", async () => {
    await buy(page, "clay-vase", "cod");
    await sql`update products set price = 50000 where slug = 'clay-vase'`;
    const before = (await lastOrder()).id;
    await place(page);
    await page.getByText("تغيّر سعر أحد المنتجات").waitFor();
    assert.equal((await lastOrder()).id, before);
    await sql`update products set price = 42000 where slug = 'clay-vase'`;
  });

  await test("two buyers cannot both take the last piece", async () => {
    await sql`update products set stock = 1 where slug = 'clay-vase'`;
    const pages = await Promise.all([newPage(), newPage()]);
    await Promise.all(pages.map((p) => buy(p, "clay-vase", "cod")));
    const [{ count: before }] = await sql`select count(*)::int from orders`;
    await Promise.all(pages.map(place));
    await Promise.all(pages.map((p) => Promise.race([p.waitForURL("**/order/**"), p.getByText("لم تعد متاحة").waitFor()])));
    const [{ count: after }] = await sql`select count(*)::int from orders`;
    assert.equal(after - before, 1);
    assert.equal(await stockOf("clay-vase"), 0);
  });

  await test("Paymob: the order is paid only by a signed callback with the right amount", async () => {
    await buy(page, "globe-lamp", "paymob");
    await place(page);
    await page.waitForURL(/unifiedcheckout/);
    const order = await lastOrder();
    const sent = intentions.at(-1);
    assert.deepEqual([sent.amount, sent.currency, sent.payment_methods, sent.auth], [94000, "EGP", [11, 22], "Token sk_test"]);
    const good = { amount_cents: 94000, order: { id: Number(order.payment_ref) } };
    const paid = async () => (await sql`select paid from orders where id = ${order.id}`)[0].paid;
    assert.equal((await paymobCallback(good, { key: "wrong" })).status, 401);
    await paymobCallback({ ...good, success: false });
    await paymobCallback({ ...good, amount_cents: 100 });
    await paymobCallback({ ...good, pending: true });
    await paymobCallback({ ...good, currency: "USD" });
    assert.equal(await paid(), false);
    await page.goto(`${base}/order/${order.token}`);
    await page.getByRole("button", { name: "ادفع الآن" }).waitFor();
    assert.equal((await paymobCallback(good)).status, 200);
    assert.equal(await paid(), true);
    await page.reload();
    await page.getByRole("heading", { name: "وصلنا طلبك" }).waitFor();
  });

  await test("Paymob down: the order survives and can be paid later, on one payment page", async () => {
    paymobDown = true;
    await buy(page, "globe-lamp", "paymob");
    await place(page);
    await page.getByText("لم تفتح صفحة الدفع").waitFor();
    paymobDown = false;
    await page.getByRole("button", { name: "ادفع الآن" }).click();
    await page.waitForURL(/unifiedcheckout/);
    const opened = intentions.length;
    await page.goto(`${base}/order/${(await lastOrder()).token}`);
    await page.getByRole("button", { name: "ادفع الآن" }).click();
    await page.waitForURL(/unifiedcheckout/);
    assert.equal(intentions.length, opened);
  });

  await test("Stripe: a signed event marks the order paid, an expired one returns the stock", async () => {
    const insert = async (ref) => (await sql`
      insert into orders (token, checkout_key, method, payment_ref, customer, items, subtotal, shipping, total, currency)
      values (${randomUUID()}, ${randomUUID()}, 'stripe', ${ref}, ${sql.json({ name: "Test", phone: "0100", email: "", city: "Cairo", address: "Street", notes: "" })},
        ${sql.json([{ slug: "striped-mug", name: "mug", options: {}, quantity: 2, price: 18000 }])}, 36000, 0, 36000, 'EGP') returning id`)[0].id;
    const send = (type, object, secret = process.env.STRIPE_WEBHOOK_SECRET) => {
      const payload = JSON.stringify({ id: "evt_1", object: "event", type, data: { object } });
      return fetch(`${base}/api/webhooks/stripe`, { method: "POST", body: payload, headers: { "stripe-signature": Stripe.webhooks.generateTestHeaderString({ payload, secret }) } });
    };
    const refs = [`cs_${randomUUID()}`, `cs_${randomUUID()}`];
    const ids = [await insert(refs[0]), await insert(refs[1])];
    const session = (i) => ({ id: refs[i], object: "checkout.session", payment_status: "paid", amount_total: 36000, currency: "egp" });
    assert.equal((await send("checkout.session.completed", session(0), "whsec_wrong")).status, 400);
    assert.equal((await sql`select paid from orders where id = ${ids[0]}`)[0].paid, false);
    assert.equal((await send("checkout.session.completed", session(0))).status, 200);
    assert.equal((await sql`select paid from orders where id = ${ids[0]}`)[0].paid, true);
    const before = await stockOf("striped-mug");
    await send("checkout.session.expired", session(1));
    await send("checkout.session.expired", session(1));
    await send("checkout.session.expired", session(0));
    assert.equal(await stockOf("striped-mug"), before + 2, "returned once, and not for the paid order");
  });

  await test("visitors cannot reach the admin or upload files", async () => {
    for (const path of ["/admin", "/admin/orders", "/admin/products", "/admin/content", "/admin/leads"]) {
      await page.goto(base + path);
      assert.match(page.url(), /\/admin\/login$/, path);
    }
    assert.equal((await fetch(`${base}/api/media`, { method: "POST", body: "x" })).status, 401);
  });

  await test("the contact form reaches the admin", async () => {
    await page.goto(`${base}/#contact`);
    await page.locator("[name=name]").fill("سائل <b>اختبار</b>");
    await page.locator("[name=phone]").fill("01099999999");
    await page.locator("[name=message]").fill("هل اللون الأزرق متاح؟");
    await page.getByRole("button", { name: "أرسل الرسالة" }).click();
    await page.getByText("وصلتنا رسالتك").waitFor();
  });

  const admin = await newPage();
  await test("sign-in refuses a wrong password and accepts the right one", async () => {
    await admin.goto(`${base}/admin/login`);
    const signIn = async (password) => {
      await admin.locator("[name=email]").fill("owner@test.dev");
      await admin.locator("[name=password]").fill(password);
      await admin.getByRole("button", { name: "دخول" }).click();
    };
    await signIn("wrong-password");
    await admin.getByText("غير صحيحة").waitFor();
    await signIn("correct-horse-9");
    await admin.waitForURL("**/admin/orders");
    await shot(admin, "admin-orders");
    await admin.goto(`${base}/admin/leads`);
    await admin.getByText("هل اللون الأزرق متاح؟").first().waitFor();
  });

  await test("cancelling an order returns its stock once", async () => {
    const [order] = await sql`select id from orders where method = 'cod' and status = 'new' and items->0->>'slug' = 'striped-mug' order by id desc limit 1`;
    const before = await stockOf("striped-mug");
    admin.on("dialog", (d) => d.accept());
    await admin.goto(`${base}/admin/orders/${order.id}`);
    await shot(admin, "admin-order");
    await admin.getByLabel("حالة الطلب").selectOption("cancelled");
    await admin.getByRole("button", { name: "حدّث الحالة" }).click();
    await admin.getByRole("button", { name: "حدّث الحالة" }).waitFor({ state: "detached" });
    assert.equal(await stockOf("striped-mug"), before + 2);
  });

  await test("a product is added with a photo and options, then edited and deleted", async () => {
    await sql`delete from products where slug = 'test-plate'`;
    await admin.goto(`${base}/admin/products/new`);
    await admin.getByLabel("الاسم", { exact: true }).fill("طبق اختبار");
    await admin.getByLabel(/^الرابط/).fill("test-plate");
    await admin.getByLabel("السعر", { exact: true }).fill("99.95");
    await admin.getByRole("button", { name: "أضف" }).click();
    await admin.getByLabel("اسم الاختيار").fill("الحجم");
    await admin.getByLabel(/^القيم/).fill("كبير، صغير");
    const png = await page.screenshot();
    await admin.locator("input[type=file]").setInputFiles({ name: "photo.png", mimeType: "image/png", buffer: png });
    await admin.getByRole("button", { name: "احذف الصورة" }).waitFor();
    await shot(admin, "admin-product");
    await admin.getByRole("button", { name: "احفظ المنتج" }).click();
    await admin.waitForURL("**/admin/products");
    const [row] = await sql`select * from products where slug = 'test-plate'`;
    assert.equal(row.price, 9995);
    assert.deepEqual(row.options, [{ name: "الحجم", values: ["كبير", "صغير"] }]);
    await page.goto(`${base}/product/test-plate`);
    await page.waitForFunction(() => [...document.images].every((i) => i.complete && i.naturalWidth > 0));
    // The owner edits the price while a sale changes the stock: the sale must not be undone
    await sql`update products set stock = 10 where slug = 'test-plate'`;
    await admin.goto(`${base}/admin/products/test-plate`);
    await admin.getByLabel("السعر", { exact: true }).fill("120");
    await sql`update products set stock = 9 where slug = 'test-plate'`;
    await admin.getByRole("button", { name: "احفظ المنتج" }).click();
    await admin.waitForURL("**/admin/products");
    const [edited] = await sql`select price, stock from products where slug = 'test-plate'`;
    assert.deepEqual([edited.price, edited.stock], [12000, 9]);
    await admin.goto(`${base}/admin/products/test-plate`);
    await admin.getByRole("button", { name: "احذف", exact: true }).last().click();
    await admin.waitForURL("**/admin/products");
    assert.equal((await sql`select 1 from products where slug = 'test-plate'`).length, 0);
  });

  await test("content edits go live, and unsafe links are refused", async () => {
    await admin.goto(`${base}/admin/content`);
    await admin.locator("summary", { hasText: "الواجهة" }).click();
    const title = admin.getByLabel("العنوان", { exact: true }).locator("visible=true").first();
    const original = await title.inputValue();
    await title.fill("عنوان جديد من لوحة التحكم");
    await shot(admin, "admin-content");
    await admin.getByRole("button", { name: "احفظ التعديلات" }).click();
    await admin.getByText("حُفظت التعديلات").waitFor();
    await page.goto(base);
    await page.getByRole("heading", { level: 1, name: "عنوان جديد من لوحة التحكم" }).waitFor();
    await title.fill(original);
    const link = admin.getByLabel("رابط الزر").locator("visible=true").first();
    const href = await link.inputValue();
    await link.fill("javascript:alert(1)");
    await admin.getByRole("button", { name: "احفظ التعديلات" }).click();
    await admin.getByText("صحّح هذا الحقل").waitFor();
    await link.fill(href);
    await admin.getByRole("button", { name: "احفظ التعديلات" }).click();
    await admin.getByText("حُفظت التعديلات").waitFor();
  });

  await test("signing out ends the session on the server", async () => {
    const cookies = await admin.context().cookies();
    await admin.getByRole("button", { name: "خروج" }).click();
    await admin.waitForURL("**/admin/login");
    await admin.context().addCookies(cookies);
    await admin.goto(`${base}/admin/orders`);
    assert.match(admin.url(), /\/admin\/login$/);
  });

  assert.deepEqual(errors, [], "no errors in the browser console");
  console.log(`\n${passed} checks passed`);
} catch (error) {
  if (shots) for (const [i, context] of browser.contexts().entries()) await context.pages()[0]?.screenshot({ path: join(shots, `failed-${i}.png`) });
  console.error("\nFAILED after", passed, "checks\n", error, "\nbrowser errors:", errors);
  process.exitCode = 1;
} finally {
  await browser.close();
  await sql.end();
  paymob.close();
}
