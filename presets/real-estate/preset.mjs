import { contact } from "../shared.mjs";

export default {
  label: "Real estate",
  fonts: {
    packages: { "@fontsource/ibm-plex-sans-arabic": "^6.0.0" },
    imports: ["@fontsource/ibm-plex-sans-arabic/400.css", "@fontsource/ibm-plex-sans-arabic/500.css", "@fontsource/ibm-plex-sans-arabic/600.css", "@fontsource/ibm-plex-sans-arabic/700.css"],
    heading: '"IBM Plex Sans Arabic"', body: '"IBM Plex Sans Arabic"', weight: 500,
  },
  radius: { box: "28px", control: "999px" },
  theme: { background: "#FFFFFF", surface: "#EEF2F1", ink: "#12211F", primary: "#0F3D3A", accent: "#FFC48A" },
  ar: {
    description: "شقق وفيلات ودوبلكس للبيع. شاهد الوحدات المتاحة وأسعارها واحجز معاينة.",
    contact: contact.ar,
    sections: [
      { type: "hero", id: "hero", variant: "panorama", title: "بيتك القادم، شوفه بنفسك", text: "وحدات جاهزة للمعاينة بأسعار واضحة. اختر الوحدة، وحدد الموعد، وسيقابلك أحد فريقنا في الموقع.", primary: { label: "شاهد الوحدات", href: "#units" }, secondary: { label: "احجز معاينة", href: "#contact" }, image: "/demo/villa-dusk.webp", imageAlt: "فيلات بيضاء حول حمام سباحة وقت الغروب" },
      { type: "listings", id: "units", navLabel: "الوحدات", title: "الوحدات المتاحة", text: "الأسعار شاملة المرافق. اضغط «استفسر عنها» وستصلنا رسالتك باسم الوحدة.", items: [
        { title: "شقة 3 غرف", location: "الحي الأول، الدور الخامس", kind: "شقق", price: "3,200,000 جنيه", specs: ["165 م²", "3 غرف", "حمامان"], image: "/demo/apartment.webp", status: "جاهزة للاستلام" },
        { title: "فيلا مستقلة بحديقة", location: "المرحلة الثانية", kind: "فيلات", price: "9,750,000 جنيه", specs: ["340 م²", "5 غرف", "حديقة 120 م²"], image: "/demo/villa.webp", status: "الاستلام خلال سنة" },
        { title: "دوبلكس بمطبخ مفتوح", location: "الحي الثاني، الدور الأرضي", kind: "دوبلكس", price: "5,400,000 جنيه", specs: ["220 م²", "4 غرف", "3 حمامات"], image: "/demo/duplex.webp", status: "جاهز للاستلام" },
      ] },
      { type: "about", id: "project", navLabel: "المشروع", title: "عن المشروع", text: "اكتب هنا موقع المشروع وعدد المباني وموعد التسليم.", points: ["بلكونة لكل شقة", "اكتب الخدمات المتاحة داخل المشروع", "اكتب أقرب الطرق والمدارس"], image: "/demo/building.webp", imageAlt: "واجهة مبنى سكني حديث ببلكونات" },
      { type: "steps", id: "steps", navLabel: "خطوات الشراء", title: "من المعاينة إلى المفتاح", items: [
        { title: "المعاينة", text: "تزور الوحدة بنفسك وتراجع الأوراق." },
        { title: "الحجز", text: "تدفع مبلغ الحجز وتستلم إيصالًا بالشروط." },
        { title: "التعاقد", text: "توقّع العقد وتبدأ الأقساط حسب الخطة التي اخترتها." },
        { title: "الاستلام", text: "نراجع الوحدة معك ثم تستلم المفتاح." },
      ] },
      { type: "faq", id: "faq", navLabel: "أسئلة", title: "أسئلة قبل الشراء", items: [
        { question: "هل يوجد تقسيط؟", answer: "نعم. اكتب هنا نسبة المقدم ومدة التقسيط." },
        { question: "ما الأوراق المتاحة للمراجعة؟", answer: "اكتب هنا المستندات التي يستطيع المشتري مراجعتها قبل الحجز." },
        { question: "هل يمكن استرداد مبلغ الحجز؟", answer: "اكتب هنا سياسة الاسترداد ومدتها." },
      ] },
      { type: "contact", id: "contact", navLabel: "احجز معاينة", title: "احجز معاينة", text: "اكتب الوحدة التي تهمك واليوم المناسب، وسنتصل بك لتأكيد الموعد.", showForm: true },
    ],
  },
  en: {
    description: "Apartments, villas and duplexes for sale. See available units with prices and book a viewing.",
    contact: contact.en,
    sections: [
      { type: "hero", id: "hero", variant: "panorama", title: "See your next home for yourself", text: "Units ready to visit, with clear prices. Choose a unit and a time, and one of our team will meet you there.", primary: { label: "See the units", href: "#units" }, secondary: { label: "Book a viewing", href: "#contact" }, image: "/demo/villa-dusk.webp", imageAlt: "White villas around a pool at dusk" },
      { type: "listings", id: "units", navLabel: "Units", title: "Available units", text: "Prices include utilities. Press “Ask about it” and your message arrives with the unit's name.", items: [
        { title: "Three-bedroom apartment", location: "First district, fifth floor", kind: "Apartments", price: "EGP 3,200,000", specs: ["165 m²", "3 bedrooms", "2 bathrooms"], image: "/demo/apartment.webp", status: "Ready to move in" },
        { title: "Detached villa with garden", location: "Phase two", kind: "Villas", price: "EGP 9,750,000", specs: ["340 m²", "5 bedrooms", "120 m² garden"], image: "/demo/villa.webp", status: "Delivery within a year" },
        { title: "Duplex with open kitchen", location: "Second district, ground floor", kind: "Duplexes", price: "EGP 5,400,000", specs: ["220 m²", "4 bedrooms", "3 bathrooms"], image: "/demo/duplex.webp", status: "Ready now" },
      ] },
      { type: "about", id: "project", navLabel: "The project", title: "About the project", text: "Write where the project is, how many buildings it has and the delivery date.", points: ["A balcony for every apartment", "Write the services inside the project", "Write the nearest roads and schools"], image: "/demo/building.webp", imageAlt: "Front of a modern apartment building with balconies" },
      { type: "steps", id: "steps", navLabel: "How to buy", title: "From viewing to keys", items: [
        { title: "Viewing", text: "You visit the unit and check the papers." },
        { title: "Reservation", text: "You pay the reservation fee and get a receipt with the terms." },
        { title: "Contract", text: "You sign, and the payment plan you chose begins." },
        { title: "Handover", text: "We inspect the unit with you, then hand over the keys." },
      ] },
      { type: "faq", id: "faq", navLabel: "Questions", title: "Before you buy", items: [
        { question: "Can I pay in instalments?", answer: "Yes. Write the down payment and the length of the plan here." },
        { question: "Which papers can I check?", answer: "Write the documents a buyer can review before reserving." },
        { question: "Is the reservation fee refundable?", answer: "Write the refund policy and its time limit here." },
      ] },
      { type: "contact", id: "contact", navLabel: "Book a viewing", title: "Book a viewing", text: "Tell us which unit you like and which day suits you. We will call to confirm.", showForm: true },
    ],
  },
};
