import { contact } from "../shared.mjs";

const base = { compareAt: null, options: [], stock: null, featured: true, active: true };
const image = (name) => [`/demo/${name}.svg`];

export default {
  label: "Online store",
  requiresStore: true,
  fonts: {
    packages: { "@fontsource-variable/readex-pro": "^6.0.0" },
    imports: ["@fontsource-variable/readex-pro"],
    heading: '"Readex Pro Variable"', body: '"Readex Pro Variable"', weight: 650,
  },
  radius: { box: "4px", control: "999px" },
  theme: { background: "#FFFFFF", surface: "#EEF0F6", ink: "#1B1D3A", primary: "#2B3AA0", accent: "#FFC9D6" },
  ar: {
    description: "أدوات منزلية ملونة للبيت، مع توصيل إلى باب بيتك.",
    contact: contact.ar,
    sections: [
      { type: "hero", id: "hero", variant: "shelf", title: "رفّ واحد يغيّر شكل الغرفة", text: "أكواب ومصابيح ووسائد بألوان تليق ببعضها. اختر قطعة، ونوصلها إلى باب بيتك.", primary: { label: "تصفّح المنتجات", href: "/shop" }, secondary: { label: "اسأل على واتساب", href: "#whatsapp" }, image: "/demo/shelf.svg", imageAlt: "رف عليه مصباح وكوب ومزهرية ووسادة وشمعة وسلة" },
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
    description: "Colourful things for the home, delivered to your door.",
    contact: contact.en,
    sections: [
      { type: "hero", id: "hero", variant: "shelf", title: "One shelf can change the room", text: "Mugs, lamps and cushions in colours that get along. Choose a piece and we bring it to your door.", primary: { label: "Browse products", href: "/shop" }, secondary: { label: "Ask on WhatsApp", href: "#whatsapp" }, image: "/demo/shelf.svg", imageAlt: "A shelf with a lamp, mug, vase, cushion, candle and basket" },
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
      { ...base, slug: "blue-mug", name: "كوب خزف أزرق", description: "كوب بيد عريضة وحافة وردية. السعة 350 مل.", price: 180, category: "المطبخ", images: image("mug"), stock: 24 },
      { ...base, slug: "amber-lamp", name: "مصباح طاولة", description: "قاعدة معدنية وغطاء قماش بلون العنبر.", price: 890, compareAt: 1050, category: "الإضاءة", images: image("lamp"), stock: 6 },
      { ...base, slug: "coral-vase", name: "مزهرية مرجانية", description: "مزهرية خزف بفتحة ضيقة تكفي ثلاثة أغصان.", price: 420, category: "الديكور", images: image("vase"), stock: 3 },
      { ...base, slug: "striped-cushion", name: "وسادة مخططة", description: "غطاء قطن بسحّاب، ويُغسل في الغسالة.", price: 310, category: "المفروشات", images: image("cushion"), options: [{ name: "المقاس", values: ["45 × 45", "60 × 60"] }, { name: "اللون", values: ["أزرق", "وردي"] }] },
      { ...base, slug: "woven-basket", name: "سلة منسوجة", description: "سلة بيد ثابتة للأغطية أو الألعاب.", price: 540, category: "الديكور", images: image("basket"), stock: 0 },
      { ...base, slug: "cotton-candle", name: "شمعة القطن", description: "شمعة برائحة القطن النظيف.", price: 230, category: "الديكور", images: image("candle"), stock: 40 },
    ],
    en: [
      { ...base, slug: "blue-mug", name: "Blue ceramic mug", description: "A mug with a wide handle and a pink rim. Holds 350 ml.", price: 180, category: "Kitchen", images: image("mug"), stock: 24 },
      { ...base, slug: "amber-lamp", name: "Table lamp", description: "Metal base with an amber fabric shade.", price: 890, compareAt: 1050, category: "Lighting", images: image("lamp"), stock: 6 },
      { ...base, slug: "coral-vase", name: "Coral vase", description: "A ceramic vase with a narrow neck, made for three stems.", price: 420, category: "Decor", images: image("vase"), stock: 3 },
      { ...base, slug: "striped-cushion", name: "Striped cushion", description: "Cotton cover with a zip. Machine washable.", price: 310, category: "Textiles", images: image("cushion"), options: [{ name: "Size", values: ["45 × 45", "60 × 60"] }, { name: "Colour", values: ["Blue", "Pink"] }] },
      { ...base, slug: "woven-basket", name: "Woven basket", description: "A basket with a fixed handle for blankets or toys.", price: 540, category: "Decor", images: image("basket"), stock: 0 },
      { ...base, slug: "cotton-candle", name: "Cotton candle", description: "A candle that smells of clean cotton.", price: 230, category: "Decor", images: image("candle"), stock: 40 },
    ],
  },
};
