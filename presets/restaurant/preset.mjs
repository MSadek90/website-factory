import { contact } from "../shared.mjs";

export default {
  label: "Restaurant or cafe",
  fonts: {
    packages: { "@fontsource-variable/el-messiri": "^6.0.0", "@fontsource/tajawal": "^6.0.0" },
    imports: ["@fontsource-variable/el-messiri", "@fontsource/tajawal/400.css", "@fontsource/tajawal/500.css", "@fontsource/tajawal/700.css"],
    heading: '"El Messiri Variable"', body: '"Tajawal"', weight: 700,
  },
  radius: { box: "28px", control: "10px" },
  theme: { background: "#FBFCF3", surface: "#E9EED6", ink: "#232B12", primary: "#3E5219", accent: "#FF7A59" },
  ar: {
    description: "مشويات وسلطات ومقبلات طازجة. شاهد القائمة والأسعار واحجز طاولتك.",
    contact: contact.ar,
    sections: [
      { type: "hero", id: "hero", variant: "block", title: "الفحم شغّال والعيش سخن", text: "مشويات على الفحم وسلطات تُحضَّر عند الطلب. احجز طاولة أو اطلب على واتساب.", primary: { label: "شاهد القائمة", href: "#menu" }, secondary: { label: "اطلب على واتساب", href: "#whatsapp" }, image: "/demo/plate.svg", imageAlt: "طبق مشويات مع ليمون وطماطم" },
      { type: "menu", id: "menu", navLabel: "القائمة", title: "القائمة", text: "الأسعار بالجنيه وتشمل الخدمة.", groups: [
        { title: "من الفحم", items: [{ name: "كباب ضاني", text: "ربع كيلو مع طحينة وعيش بلدي", price: "260" }, { name: "شيش طاووق", text: "صدور دجاج متبّلة بالزبادي والليمون", price: "190" }, { name: "كفتة بالبقدونس", text: "أربعة أصابع مع بصل بالسماق", price: "175" }] },
        { title: "مقبلات وسلطات", items: [{ name: "حمص بزيت الزيتون", text: "يُقدَّم مع عيش ساخن", price: "70" }, { name: "سلطة خضراء بالليمون", text: "خس وجرجير وطماطم", price: "55" }, { name: "بابا غنوج", text: "باذنجان مشوي على الفحم", price: "65" }] },
      ] },
      { type: "gallery", id: "gallery", navLabel: "الصور", title: "من المطبخ", items: [{ image: "/demo/grill.svg", caption: "أسياخ مشكلة" }, { image: "/demo/salad.svg", caption: "سلطة خضراء بالليمون" }, { image: "/demo/hummus.svg", caption: "حمص بزيت الزيتون" }] },
      { type: "contact", id: "contact", navLabel: "احجز طاولة", title: "احجز طاولة", text: "اكتب عدد الأفراد واليوم والساعة، وسنتصل بك للتأكيد.", showForm: true },
    ],
  },
  en: {
    description: "Charcoal grills, salads and starters. See the menu with prices and book a table.",
    contact: contact.en,
    sections: [
      { type: "hero", id: "hero", variant: "block", title: "The coals are hot and so is the bread", text: "Charcoal grills, and salads made when you order. Book a table or order on WhatsApp.", primary: { label: "See the menu", href: "#menu" }, secondary: { label: "Order on WhatsApp", href: "#whatsapp" }, image: "/demo/plate.svg", imageAlt: "A plate of grilled skewers with lemon and tomato" },
      { type: "menu", id: "menu", navLabel: "Menu", title: "Menu", text: "Prices are in Egyptian pounds and include service.", groups: [
        { title: "From the coals", items: [{ name: "Lamb kebab", text: "A quarter kilo with tahini and baladi bread", price: "260" }, { name: "Shish tawook", text: "Chicken breast in yoghurt and lemon", price: "190" }, { name: "Parsley kofta", text: "Four pieces with sumac onions", price: "175" }] },
        { title: "Starters and salads", items: [{ name: "Hummus with olive oil", text: "Served with hot bread", price: "70" }, { name: "Green salad with lemon", text: "Lettuce, rocket and tomato", price: "55" }, { name: "Baba ghanoush", text: "Aubergine grilled over charcoal", price: "65" }] },
      ] },
      { type: "gallery", id: "gallery", navLabel: "Photos", title: "From the kitchen", items: [{ image: "/demo/grill.svg", caption: "Mixed skewers" }, { image: "/demo/salad.svg", caption: "Green salad with lemon" }, { image: "/demo/hummus.svg", caption: "Hummus with olive oil" }] },
      { type: "contact", id: "contact", navLabel: "Book a table", title: "Book a table", text: "Tell us how many people, the day and the time. We will call to confirm.", showForm: true },
    ],
  },
};
