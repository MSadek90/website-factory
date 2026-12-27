import { config } from "@/config";

const ar = {
  panel: "لوحة التحكم", signIn: "دخول", signOut: "خروج", email: "البريد الإلكتروني", password: "كلمة السر",
  wrongLogin: "البريد أو كلمة السر غير صحيحة.", tooMany: "محاولات كثيرة. انتظر ربع ساعة ثم جرّب مرة أخرى.",
  leads: "الرسائل", content: "محتوى الموقع", account: "الحساب", viewSite: "افتح الموقع",
  noLeads: "لا توجد رسائل بعد. رسائل نموذج التواصل ستظهر هنا.", handled: "تم الرد", markHandled: "علّمها: تم الرد", markOpen: "أعد فتحها", delete: "احذف", confirmDelete: "الحذف نهائي. هل تريد المتابعة؟",
  save: "احفظ التعديلات", saving: "جارٍ الحفظ", saved: "حُفظت التعديلات وظهرت على الموقع.", unsaved: "عندك تعديلات لم تُحفظ.", saveFailed: "لم تُحفظ التعديلات. تأكد من الاتصال وجرّب مرة أخرى.", fix: "صحّح هذا الحقل",
  add: "أضف", remove: "احذف", up: "إلى أعلى", down: "إلى أسفل", hide: "أخفِ القسم", show: "أظهر القسم", hiddenNow: "مخفي", addSection: "أضف قسمًا",
  upload: "ارفع صورة", uploading: "جارٍ الرفع", uploadFailed: "لم تُرفع الصورة. استخدم صورة JPG أو PNG أو WebP وجرّب مرة أخرى.", removeImage: "احذف الصورة",
  general: "بيانات الموقع", sections: "أقسام الصفحة",
  currentPassword: "كلمة السر الحالية", newPassword: "كلمة السر الجديدة", changePassword: "غيّر كلمة السر", passwordChanged: "تغيّرت كلمة السر.", passwordShort: "كلمة السر الجديدة لا تقل عن 10 أحرف.",
  older: "الأقدم", newer: "الأحدث",
};
const en: typeof ar = {
  panel: "Admin", signIn: "Sign in", signOut: "Sign out", email: "Email", password: "Password",
  wrongLogin: "The email or password is wrong.", tooMany: "Too many attempts. Wait 15 minutes, then try again.",
  leads: "Messages", content: "Site content", account: "Account", viewSite: "Open site",
  noLeads: "No messages yet. Messages from the contact form appear here.", handled: "Answered", markHandled: "Mark as answered", markOpen: "Reopen", delete: "Delete", confirmDelete: "This cannot be undone. Continue?",
  save: "Save changes", saving: "Saving", saved: "Changes saved and live on the site.", unsaved: "You have unsaved changes.", saveFailed: "Changes were not saved. Check your connection and try again.", fix: "Fix this field",
  add: "Add", remove: "Remove", up: "Move up", down: "Move down", hide: "Hide section", show: "Show section", hiddenNow: "Hidden", addSection: "Add section",
  upload: "Upload image", uploading: "Uploading", uploadFailed: "The image did not upload. Use a JPG, PNG or WebP and try again.", removeImage: "Remove image",
  general: "Site details", sections: "Page sections",
  currentPassword: "Current password", newPassword: "New password", changePassword: "Change password", passwordChanged: "Password changed.", passwordShort: "The new password needs at least 10 characters.",
  older: "Older", newer: "Newer",
};
export const adminUi = config.locale === "ar" ? ar : en;

const arFields: Record<string, string> = {
  name: "الاسم", description: "الوصف (يظهر في نتائج البحث)", logo: "الشعار", contact: "بيانات التواصل", phone: "رقم الهاتف", whatsapp: "رقم واتساب (أرقام فقط بكود الدولة)", email: "البريد الإلكتروني", address: "العنوان", mapUrl: "رابط الخريطة", hours: "المواعيد", days: "الأيام", time: "الوقت",
  social: "صفحات التواصل", theme: "الألوان", background: "الخلفية", surface: "الخلفية الثانية", ink: "النص", primary: "اللون الأساسي", accent: "اللون المساعد", shipping: "الشحن", fee: "سعر الشحن", freeOver: "شحن مجاني فوق مبلغ (صفر يلغيه)",
  navLabel: "الاسم في القائمة العلوية", title: "العنوان", text: "النص", label: "نص الزر", href: "رابط الزر", secondary: "الزر الثاني", image: "الصورة", imageAlt: "وصف الصورة", variant: "شكل الواجهة", items: "العناصر", location: "المكان", kind: "النوع (للتصفية)", price: "السعر", specs: "المواصفات", status: "الحالة", groups: "المجموعات", points: "النقاط", caption: "التعليق", quote: "الرأي", question: "السؤال", answer: "الإجابة", showForm: "أظهر نموذج الرسائل", primaryButton: "الزر الأول",
};
const enFields: Record<string, string> = {
  description: "Description (shown in search results)", whatsapp: "WhatsApp (digits only, with country code)", mapUrl: "Map link", surface: "Second background", ink: "Text colour", freeOver: "Free shipping above (0 turns it off)", fee: "Shipping fee", navLabel: "Name in the top menu", href: "Button link", label: "Button text", secondary: "Second button", imageAlt: "Image description", variant: "Hero layout", specs: "Details", kind: "Kind (for the filter)", showForm: "Show the message form", primaryButton: "First button",
};
export function fieldLabel(key: string) {
  const known = (config.locale === "ar" ? arFields : enFields)[key];
  return known ?? key.charAt(0).toUpperCase() + key.slice(1);
}

const arSections: Record<string, string> = {
  hero: "الواجهة", listings: "وحدات أو عقارات", features: "المميزات", steps: "الخطوات", menu: "قائمة الأسعار", about: "نص وصورة", gallery: "معرض صور", testimonials: "آراء العملاء", faq: "أسئلة شائعة", products: "منتجات مختارة", contact: "التواصل",
};
const enSections: Record<string, string> = {
  hero: "Hero", listings: "Units or properties", features: "Features", steps: "Steps", menu: "Price list", about: "Text and image", gallery: "Gallery", testimonials: "Reviews", faq: "Questions", products: "Featured products", contact: "Contact",
};
export const sectionName = (type: string) => (config.locale === "ar" ? arSections : enSections)[type] ?? type;

export const heroVariants: Record<string, string> = config.locale === "ar"
  ? { panorama: "صورة تملأ الشاشة والنص أسفلها", shelf: "عنوان عريض وصورة كبيرة تحته", block: "نص كبير فوق صورة قريبة", split: "مربعات: نص وصورة ومواعيد وهاتف" }
  : { panorama: "Full-screen photo, text at the bottom", shelf: "Wide headline, large photo below", block: "Large text over a close-up photo", split: "Tiles: text, photo, opening hours and phone" };

export const formatDate = (date: Date) =>
  new Intl.DateTimeFormat(config.locale === "ar" ? "ar-EG-u-nu-latn" : "en-GB", { dateStyle: "medium", timeStyle: "short", timeZone: config.timeZone }).format(date);
