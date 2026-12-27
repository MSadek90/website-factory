import { config } from "@/config";

const ar = {
  skip: "انتقل إلى المحتوى", menu: "القائمة", close: "إغلاق", home: "الرئيسية",
  whatsapp: "واتساب", call: "اتصال", phone: "الهاتف", email: "البريد الإلكتروني", address: "العنوان", hours: "المواعيد", openMap: "افتح الخريطة",
  askAbout: "استفسر عنها", askMessage: "أهلًا، أريد تفاصيل أكثر عن:",
  yourName: "الاسم", yourPhone: "رقم الهاتف", yourMessage: "رسالتك", sendWhatsapp: "أرسل على واتساب", send: "أرسل الرسالة", sending: "جارٍ الإرسال",
  sent: "وصلتنا رسالتك، وسنتصل بك.", rights: "جميع الحقوق محفوظة",
  notFound: "هذه الصفحة غير موجودة", notFoundText: "ربما تغيّر الرابط. ابدأ من الصفحة الرئيسية.", goHome: "إلى الصفحة الرئيسية",
  errorTitle: "لم تكتمل العملية", errorText: "حدثت مشكلة أثناء تحميل الصفحة. جرّب مرة أخرى.", retry: "جرّب مرة أخرى",
  shop: "المتجر", all: "الكل", cart: "السلة", addToCart: "أضف إلى السلة", added: "أُضيف إلى السلة", viewCart: "افتح السلة",
  soldOut: "نفدت الكمية", only: (n: number) => `متبقٍ ${n} فقط`, quantity: "الكمية", remove: "احذف", choose: "اختر",
  emptyCart: "السلة فارغة", emptyCartText: "تصفّح المنتجات وأضف ما يعجبك.", browse: "تصفّح المنتجات", noProducts: "لا توجد منتجات هنا حتى الآن.",
  subtotal: "المجموع", shipping: "الشحن", free: "مجاني", total: "الإجمالي", checkout: "أكمل الطلب",
  orderWhatsapp: "اطلب على واتساب", newOrder: "طلب جديد", viewAll: "كل المنتجات", was: "بدلًا من", save: "وفّر",
};

const en: typeof ar = {
  skip: "Skip to content", menu: "Menu", close: "Close", home: "Home",
  whatsapp: "WhatsApp", call: "Call", phone: "Phone", email: "Email", address: "Address", hours: "Hours", openMap: "Open map",
  askAbout: "Ask about it", askMessage: "Hello, I would like to know more about:",
  yourName: "Name", yourPhone: "Phone number", yourMessage: "Message", sendWhatsapp: "Send on WhatsApp", send: "Send message", sending: "Sending",
  sent: "We have your message and will call you.", rights: "All rights reserved",
  notFound: "This page does not exist", notFoundText: "The link may have changed. Start from the home page.", goHome: "Go to the home page",
  errorTitle: "That did not go through", errorText: "The page could not load. Try again.", retry: "Try again",
  shop: "Shop", all: "All", cart: "Cart", addToCart: "Add to cart", added: "Added to cart", viewCart: "Open cart",
  soldOut: "Sold out", only: (n: number) => `Only ${n} left`, quantity: "Quantity", remove: "Remove", choose: "Choose",
  emptyCart: "Your cart is empty", emptyCartText: "Browse the products and add what you like.", browse: "Browse products", noProducts: "No products here yet.",
  subtotal: "Subtotal", shipping: "Shipping", free: "Free", total: "Total", checkout: "Check out",
  orderWhatsapp: "Order on WhatsApp", newOrder: "New order", viewAll: "All products", was: "Was", save: "Save",
};

export const ui = config.locale === "ar" ? ar : en;
export const dir = config.locale === "ar" ? "rtl" : "ltr";
