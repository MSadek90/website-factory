import { contact } from "../shared.mjs";

export default {
  label: "Real estate",
  fonts: {
    packages: { "@fontsource-variable/alexandria": "^6.0.0", "@fontsource/ibm-plex-sans-arabic": "^6.0.0" },
    imports: ["@fontsource-variable/alexandria", "@fontsource/ibm-plex-sans-arabic/400.css", "@fontsource/ibm-plex-sans-arabic/600.css", "@fontsource/ibm-plex-sans-arabic/700.css"],
    heading: '"Alexandria Variable"', body: '"IBM Plex Sans Arabic"', weight: 600,
  },
  radius: { box: "0px", control: "0px" },
  theme: { background: "#F4F6F5", surface: "#E4EAE8", ink: "#14302F", primary: "#123F41", accent: "#F2B84B" },
  ar: {
    description: "شقق وفيلات ومحلات للبيع. شاهد الوحدات المتاحة وأسعارها واحجز معاينة.",
    contact: contact.ar,
    sections: [
      { type: "hero", id: "hero", variant: "panorama", title: "شقتك الجاية نورها مفتوح ومستنياك", text: "وحدات جاهزة للمعاينة بأسعار واضحة. اختر الوحدة، وحدد الموعد، وسيقابلك أحد فريقنا في الموقع.", primary: { label: "شاهد الوحدات", href: "#units" }, secondary: { label: "احجز معاينة", href: "#contact" }, image: "/demo/street.svg", imageAlt: "شارع سكني وقت الغروب ونوافذ العمارات مضاءة" },
      { type: "listings", id: "units", navLabel: "الوحدات", title: "الوحدات المتاحة", text: "الأسعار شاملة المرافق. اضغط «استفسر عنها» وستصلنا رسالتك باسم الوحدة.", items: [
        { title: "شقة 3 غرف", location: "الحي الأول، الدور الخامس", price: "3,200,000 جنيه", specs: ["165 م²", "3 غرف", "حمامان"], image: "/demo/apartment.svg", status: "جاهزة للاستلام" },
        { title: "فيلا مستقلة بحديقة", location: "المرحلة الثانية", price: "9,750,000 جنيه", specs: ["340 م²", "5 غرف", "حديقة 120 م²"], image: "/demo/villa.svg", status: "الاستلام خلال سنة" },
        { title: "محل على الشارع الرئيسي", location: "الواجهة التجارية", price: "2,400,000 جنيه", specs: ["48 م²", "واجهة 6 متر"], image: "/demo/shop.svg", status: "جاهز للاستلام" },
      ] },
      { type: "about", id: "plan", navLabel: "المخطط", title: "كل غرفة لها شباك", text: "المخطط يفصل غرف النوم عن الاستقبال، ولا توجد مساحة ضائعة في ممرات طويلة.", points: ["استقبال يتسع لركنين", "مطبخ بشباك ومساحة لغسالة", "غرفة رئيسية بحمام خاص"], image: "/demo/plan.svg", imageAlt: "مخطط شقة من أربع مساحات" },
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
    description: "Apartments, villas and shops for sale. See available units with prices and book a viewing.",
    contact: contact.en,
    sections: [
      { type: "hero", id: "hero", variant: "panorama", title: "The lights are on. Come and see your next home", text: "Units ready to visit, with clear prices. Choose a unit and a time, and one of our team will meet you there.", primary: { label: "See the units", href: "#units" }, secondary: { label: "Book a viewing", href: "#contact" }, image: "/demo/street.svg", imageAlt: "A residential street at dusk with lit windows" },
      { type: "listings", id: "units", navLabel: "Units", title: "Available units", text: "Prices include utilities. Press “Ask about it” and your message arrives with the unit's name.", items: [
        { title: "Three-bedroom apartment", location: "First district, fifth floor", price: "EGP 3,200,000", specs: ["165 m²", "3 bedrooms", "2 bathrooms"], image: "/demo/apartment.svg", status: "Ready to move in" },
        { title: "Detached villa with garden", location: "Phase two", price: "EGP 9,750,000", specs: ["340 m²", "5 bedrooms", "120 m² garden"], image: "/demo/villa.svg", status: "Delivery within a year" },
        { title: "Shop on the main street", location: "Commercial front", price: "EGP 2,400,000", specs: ["48 m²", "6 m frontage"], image: "/demo/shop.svg", status: "Ready now" },
      ] },
      { type: "about", id: "plan", navLabel: "Floor plan", title: "Every room has a window", text: "The plan keeps bedrooms away from the reception and wastes no space on long corridors.", points: ["Reception with room for two seating areas", "Kitchen with a window and space for a washer", "Main bedroom with its own bathroom"], image: "/demo/plan.svg", imageAlt: "Floor plan of an apartment" },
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
