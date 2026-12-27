import { config } from "@/config";

const ar = {
  checkout: "إتمام الطلب", delivery: "بيانات التوصيل", payment: "طريقة الدفع", city: "المدينة", address: "العنوان بالتفصيل", email: "البريد الإلكتروني", emailCard: "البريد الإلكتروني (مطلوب للدفع بالكارت)", notes: "ملاحظات (اختياري)",
  place: "أكّد الطلب", placing: "جارٍ تأكيد الطلب", backToCart: "عدّل السلة",
  methods: { cod: "الدفع عند الاستلام", whatsapp: "أكمل الاتفاق على واتساب", paymob: "كارت بنكي أو محفظة", stripe: "كارت بنكي" } as Record<string, string>,
  errors: {
    invalid: "راجع بياناتك: الاسم ورقم الهاتف والعنوان مطلوبة.", email: "اكتب بريدًا إلكترونيًا صحيحًا للدفع بالكارت.",
    stock: "الكمية المطلوبة لم تعد متاحة من", changed: "أحد المنتجات تغيّر أو لم يعد متاحًا. راجع السلة ثم أكمل الطلب.", price: "تغيّر سعر أحد المنتجات أو الشحن. راجع الإجمالي الجديد ثم أكّد الطلب.",
    method: "طريقة الدفع هذه غير متاحة. اختر طريقة أخرى.", busy: "طلبات كثيرة خلال وقت قصير. انتظر عشر دقائق ثم جرّب مرة أخرى.", failed: "لم يُسجَّل الطلب. تأكد من الاتصال وجرّب مرة أخرى.",
  },
  order: "طلب رقم", thanks: "وصلنا طلبك", awaiting: "الطلب في انتظار الدفع", awaitingText: "إذا دفعت بالفعل، فستتغير الحالة خلال دقائق.", payNow: "ادفع الآن", payFailed: "لم تفتح صفحة الدفع. جرّب مرة أخرى، أو تواصل معنا.", refresh: "حدّث الحالة", cancelledText: "أُلغي هذا الطلب. إذا كان قد خُصم منك مبلغ فتواصل معنا.", sendWhatsapp: "أرسل الطلب على واتساب", keepLink: "احتفظ برابط هذه الصفحة لمتابعة طلبك.",
  status: { new: "جديد", confirmed: "مؤكد", shipped: "في الطريق", delivered: "تم التسليم", cancelled: "ملغي" } as Record<string, string>,
  paid: "مدفوع", unpaid: "غير مدفوع", markPaid: "علّمه: مدفوع", markUnpaid: "علّمه: غير مدفوع", paidCancelled: "وصل دفع لهذا الطلب بعد إلغائه. أعد المبلغ للعميل أو اتفق معه على طلب جديد.",
  orders: "الطلبات", noOrders: "لا توجد طلبات بعد.", customer: "العميل", items: "المنتجات", state: "حالة الطلب", update: "حدّث الحالة", cancelNote: "الإلغاء نهائي ويعيد الكميات إلى المخزون. هل تريد المتابعة؟",
  products: "المنتجات", newProduct: "أضف منتجًا", noProducts: "لا توجد منتجات بعد. أضف أول منتج.", edit: "عدّل", name: "الاسم", slug: "الرابط (إنجليزي صغير وشرطات)", description: "الوصف", price: "السعر", compareAt: "السعر قبل الخصم (اختياري)", category: "التصنيف", stock: "الكمية في المخزن (فارغة = لا تُتابَع)", featured: "أظهره في الصفحة الرئيسية", active: "معروض للبيع", inactive: "غير معروض", images: "الصور", options: "الاختيارات (مثل المقاس واللون)", optionName: "اسم الاختيار", optionValues: "القيم، افصل بينها بفاصلة", save: "احفظ المنتج", slugTaken: "يوجد منتج آخر بنفس الرابط.",
};
const en: typeof ar = {
  checkout: "Checkout", delivery: "Delivery details", payment: "Payment", city: "City", address: "Full address", email: "Email", emailCard: "Email (needed for card payment)", notes: "Notes (optional)",
  place: "Place order", placing: "Placing order", backToCart: "Edit cart",
  methods: { cod: "Cash on delivery", whatsapp: "Arrange it on WhatsApp", paymob: "Card or wallet", stripe: "Card" },
  errors: {
    invalid: "Check your details: name, phone number and address are needed.", email: "Enter a valid email to pay by card.",
    stock: "There is no longer enough stock of", changed: "A product changed or is no longer available. Review your cart, then check out.", price: "A price or the shipping fee changed. Review the new total, then place the order.",
    method: "This payment method is not available. Choose another one.", busy: "Too many orders in a short time. Wait 10 minutes, then try again.", failed: "The order was not placed. Check your connection and try again.",
  },
  order: "Order", thanks: "We have your order", awaiting: "Waiting for payment", awaitingText: "If you already paid, this will update within minutes.", payNow: "Pay now", payFailed: "The payment page did not open. Try again, or contact us.", refresh: "Refresh status", cancelledText: "This order is cancelled. If you were charged, contact us.", sendWhatsapp: "Send order on WhatsApp", keepLink: "Keep this page's link to follow your order.",
  status: { new: "New", confirmed: "Confirmed", shipped: "On the way", delivered: "Delivered", cancelled: "Cancelled" },
  paid: "Paid", unpaid: "Not paid", markPaid: "Mark as paid", markUnpaid: "Mark as not paid", paidCancelled: "A payment arrived after this order was cancelled. Refund the customer or agree on a new order.",
  orders: "Orders", noOrders: "No orders yet.", customer: "Customer", items: "Products", state: "Order status", update: "Update status", cancelNote: "Cancelling is final and returns the items to stock. Continue?",
  products: "Products", newProduct: "Add product", noProducts: "No products yet. Add the first one.", edit: "Edit", name: "Name", slug: "Link (small English letters and dashes)", description: "Description", price: "Price", compareAt: "Price before discount (optional)", category: "Category", stock: "Stock (empty = not tracked)", featured: "Show on the home page", active: "On sale", inactive: "Not on sale", images: "Images", options: "Options (such as size or colour)", optionName: "Option name", optionValues: "Values, separated by commas", save: "Save product", slugTaken: "Another product already uses this link.",
};
export const storeUi = config.locale === "ar" ? ar : en;
