import { contact } from "../shared.mjs";

const base = { compareAt: null, options: [], stock: null, featured: true, active: true };
const image = (name) => [`/demo/${name}.webp`];

export default {
  label: "Online store",
  requiresStore: true,
  fonts: {
    packages: { "@fontsource-variable/alexandria": "^6.0.0" },
    imports: ["@fontsource-variable/alexandria"],
    heading: '"Alexandria Variable"', body: '"Alexandria Variable"', weight: 500,
  },
  radius: { box: "24px", control: "999px" },
  theme: { background: "#FFFFFF", surface: "#EFEBE8", ink: "#241C19", primary: "#241C19", accent: "#E9C3AE" },
  ar: {
    description: "خزف وإضاءة ومفروشات للبيت، مع توصيل إلى باب بيتك.",
    contact: contact.ar,
    sections: [
      { type: "hero", id: "hero", variant: "shelf", title: "بيت أهدى، قطعة قطعة", text: "خزف وإضاءة ومفروشات بألوان طبيعية تليق ببعضها.", primary: { label: "تصفّح المنتجات", href: "/shop" }, secondary: { label: "اسأل على واتساب", href: "#whatsapp" }, image: "/demo/vases.webp", imageAlt: "مزهريات خزف بدرجات البيج والبني على قماش أبيض" },
      { type: "products", id: "products", title: "وصل حديثًا", text: "" },
      { type: "features", id: "delivery", navLabel: "التوصيل", title: "التوصيل والاسترجاع", text: "راجع هذه البنود وعدّلها حسب سياسة المتجر.", items: [
        { title: "مدة التوصيل", text: "اكتب عدد الأيام داخل المدينة وخارجها." },
        { title: "الاسترجاع", text: "اكتب المدة المسموح بها وحالة المنتج المطلوبة." },
        { title: "القطع القابلة للكسر", text: "اكتب ما يحدث إذا وصلت القطعة مكسورة." },
        { title: "الدفع", text: "طرق الدفع المتاحة تظهر لك قبل تأكيد الطلب." },
      ] },
      { type: "contact", id: "contact", navLabel: "تواصل معنا", title: "تواصل معنا", text: "اسأل عن مقاس أو لون أو طلب سابق.", showForm: true },
    ],
  },
  en: {
    description: "Ceramics, lighting and textiles for the home, delivered to your door.",
    contact: contact.en,
    sections: [
      { type: "hero", id: "hero", variant: "shelf", title: "A calmer home, piece by piece", text: "Ceramics, lighting and textiles in natural colours that belong together.", primary: { label: "Browse products", href: "/shop" }, secondary: { label: "Ask on WhatsApp", href: "#whatsapp" }, image: "/demo/vases.webp", imageAlt: "Beige and brown ceramic vases on white cloth" },
      { type: "products", id: "products", title: "New in", text: "" },
      { type: "features", id: "delivery", navLabel: "Delivery", title: "Delivery and returns", text: "Review these and edit them to match the store's policy.", items: [
        { title: "Delivery time", text: "Write the number of days inside and outside the city." },
        { title: "Returns", text: "Write the time limit and the condition the item must be in." },
        { title: "Fragile items", text: "Write what happens if something arrives broken." },
        { title: "Payment", text: "You see the available payment methods before placing the order." },
      ] },
      { type: "contact", id: "contact", navLabel: "Contact", title: "Contact us", text: "Ask about a size, a colour or an earlier order.", showForm: true },
    ],
  },
  products: {
    ar: [
      { ...base, slug: "clay-vase", name: "مزهرية طين", description: "مزهرية خزف غير لامعة بفتحة ضيقة تكفي ثلاثة أغصان.", price: 420, category: "الديكور", images: image("clay-vase"), stock: 3 },
      { ...base, slug: "globe-lamp", name: "مصباح كروي", description: "كرة زجاج أبيض على قاعدة معدنية، بإضاءة دافئة لا تُجهد العين.", price: 890, compareAt: 1050, category: "الإضاءة", images: image("globe-lamp"), stock: 6 },
      { ...base, slug: "striped-mug", name: "كوب خزف مخطط", description: "كوب بخطوط محفورة يدويًا ويد عريضة. السعة 350 مل.", price: 180, category: "المطبخ", images: image("striped-mug"), stock: 24 },
      { ...base, slug: "linen-cushion", name: "وسادة منقوشة", description: "غطاء بسحّاب، ويُغسل في الغسالة.", price: 310, category: "المفروشات", images: image("linen-cushion"), options: [{ name: "المقاس", values: ["45 × 45", "60 × 60"] }, { name: "اللون", values: ["بيج", "رمادي"] }] },
      { ...base, slug: "glass-candle", name: "شمعة في برطمان زجاج", description: "شمعة بفتيل خشب، والبرطمان يصلح للاستخدام بعدها.", price: 230, category: "الديكور", images: image("glass-candle"), stock: 40 },
      { ...base, slug: "vase-set", name: "طقم مزهريات حجري", description: "ثلاث قطع: أسطوانة وحلقة وكرة صغيرة.", price: 1240, category: "الديكور", images: image("vase-set"), stock: 0 },
    ],
    en: [
      { ...base, slug: "clay-vase", name: "Clay vase", description: "A matt ceramic vase with a narrow neck, made for three stems.", price: 420, category: "Decor", images: image("clay-vase"), stock: 3 },
      { ...base, slug: "globe-lamp", name: "Globe lamp", description: "A white glass globe on a metal base, with a warm, soft light.", price: 890, compareAt: 1050, category: "Lighting", images: image("globe-lamp"), stock: 6 },
      { ...base, slug: "striped-mug", name: "Striped ceramic mug", description: "A mug with hand-carved stripes and a wide handle. Holds 350 ml.", price: 180, category: "Kitchen", images: image("striped-mug"), stock: 24 },
      { ...base, slug: "linen-cushion", name: "Patterned cushion", description: "Cover with a zip. Machine washable.", price: 310, category: "Textiles", images: image("linen-cushion"), options: [{ name: "Size", values: ["45 × 45", "60 × 60"] }, { name: "Colour", values: ["Beige", "Grey"] }] },
      { ...base, slug: "glass-candle", name: "Candle in a glass jar", description: "A wooden-wick candle. Keep the jar when it is finished.", price: 230, category: "Decor", images: image("glass-candle"), stock: 40 },
      { ...base, slug: "vase-set", name: "Stone vase set", description: "Three pieces: a cylinder, a ring and a small globe.", price: 1240, category: "Decor", images: image("vase-set"), stock: 0 },
    ],
  },
};
