import { contact } from "../shared.mjs";

export default {
  label: "Restaurant or cafe",
  fonts: {
    packages: { "@fontsource-variable/cairo": "^6.0.0" },
    imports: ["@fontsource-variable/cairo"],
    heading: '"Cairo Variable"', body: '"Cairo Variable"', weight: 900,
  },
  radius: { box: "36px", control: "999px" },
  theme: { background: "#15100D", surface: "#211915", ink: "#F6EEE6", primary: "#D4330D", accent: "#F6EEE6" },
  ar: {
    description: "مشويات وسلطات ومقبلات طازجة. شاهد القائمة والأسعار واحجز طاولتك.",
    contact: contact.ar,
    sections: [
      { type: "hero", id: "hero", variant: "block", title: "على الفحم", text: "مشويات على الفحم وسلطات تُحضَّر عند الطلب. احجز طاولة أو اطلب على واتساب.", primary: { label: "شاهد القائمة", href: "#menu" }, secondary: { label: "اطلب على واتساب", href: "#whatsapp" }, image: "/demo/skewers.webp", imageAlt: "أسياخ كفتة على الفحم والدخان يتصاعد منها" },
      { type: "menu", id: "menu", navLabel: "القائمة", title: "القائمة", text: "الأسعار بالجنيه وتشمل الخدمة.", groups: [
        { title: "من الفحم", image: "/demo/kofta-plate.webp", items: [{ name: "كباب ضاني", text: "ربع كيلو مع طحينة وعيش بلدي", price: "260" }, { name: "شيش طاووق", text: "صدور دجاج متبّلة بالزبادي والليمون", price: "190" }, { name: "كفتة بالبقدونس", text: "أربعة أصابع مع بصل بالسماق", price: "175" }] },
        { title: "مقبلات وسلطات", image: "/demo/hummus.webp", items: [{ name: "حمص بزيت الزيتون", text: "يُقدَّم مع عيش ساخن", price: "70" }, { name: "فتوش", text: "خس وطماطم وخبز محمص ودبس رمان", price: "55" }, { name: "بابا غنوج", text: "باذنجان مشوي على الفحم", price: "65" }] },
      ] },
      { type: "gallery", id: "gallery", navLabel: "الصور", title: "المكان والمطبخ", items: [{ image: "/demo/dining-room.webp", caption: "الصالة" }, { image: "/demo/mixed-grill.webp", caption: "مشويات مشكلة" }, { image: "/demo/fattoush.webp", caption: "فتوش" }] },
      { type: "contact", id: "contact", navLabel: "احجز طاولة", title: "احجز طاولة", text: "اكتب عدد الأفراد واليوم والساعة، وسنتصل بك للتأكيد.", showForm: true },
    ],
  },
  en: {
    description: "Charcoal grills, salads and starters. See the menu with prices and book a table.",
    contact: contact.en,
    sections: [
      { type: "hero", id: "hero", variant: "block", title: "Over charcoal", text: "Charcoal grills, and salads made when you order. Book a table or order on WhatsApp.", primary: { label: "See the menu", href: "#menu" }, secondary: { label: "Order on WhatsApp", href: "#whatsapp" }, image: "/demo/skewers.webp", imageAlt: "Kofta skewers smoking over charcoal" },
      { type: "menu", id: "menu", navLabel: "Menu", title: "Menu", text: "Prices are in Egyptian pounds and include service.", groups: [
        { title: "From the coals", image: "/demo/kofta-plate.webp", items: [{ name: "Lamb kebab", text: "A quarter kilo with tahini and baladi bread", price: "260" }, { name: "Shish tawook", text: "Chicken breast in yoghurt and lemon", price: "190" }, { name: "Parsley kofta", text: "Four pieces with sumac onions", price: "175" }] },
        { title: "Starters and salads", image: "/demo/hummus.webp", items: [{ name: "Hummus with olive oil", text: "Served with hot bread", price: "70" }, { name: "Fattoush", text: "Lettuce, tomato, toasted bread and pomegranate molasses", price: "55" }, { name: "Baba ghanoush", text: "Aubergine grilled over charcoal", price: "65" }] },
      ] },
      { type: "gallery", id: "gallery", navLabel: "Photos", title: "The room and the kitchen", items: [{ image: "/demo/dining-room.webp", caption: "Dining room" }, { image: "/demo/mixed-grill.webp", caption: "Mixed grill" }, { image: "/demo/fattoush.webp", caption: "Fattoush" }] },
      { type: "contact", id: "contact", navLabel: "Book a table", title: "Book a table", text: "Tell us how many people, the day and the time. We will call to confirm.", showForm: true },
    ],
  },
};
