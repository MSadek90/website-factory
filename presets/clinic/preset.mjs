import { contact } from "../shared.mjs";

export default {
  label: "Clinic, office or services",
  fonts: {
    packages: { "@fontsource-variable/readex-pro": "^6.0.0" },
    imports: ["@fontsource-variable/readex-pro"],
    heading: '"Readex Pro Variable"', body: '"Readex Pro Variable"', weight: 500,
  },
  radius: { box: "32px", control: "999px" },
  theme: { background: "#FFFFFF", surface: "#EFF5F6", ink: "#0F2830", primary: "#06393F", accent: "#B5F0DA" },
  ar: {
    description: "كشف ومتابعة بمواعيد محددة. اعرف المواعيد والخدمات واحجز موعدك.",
    contact: contact.ar,
    sections: [
      { type: "hero", id: "hero", variant: "split", title: "موعد محدد، بدون انتظار طويل", text: "احجز اليوم المناسب، وسنؤكد لك الساعة قبل أن تخرج من بيتك.", primary: { label: "احجز موعدًا", href: "#contact" }, secondary: { label: "الخدمات", href: "#services" }, image: "/demo/waiting-room.webp", imageAlt: "صالة انتظار مضيئة بمقاعد زرقاء" },
      { type: "features", id: "services", navLabel: "الخدمات", title: "الخدمات", text: "عدّل القائمة حسب تخصص المكان.", items: [
        { title: "الكشف الأول", text: "اكتب مدة الكشف وما يشمله." },
        { title: "المتابعة", text: "اكتب خلال كم يوم تكون المتابعة مجانية." },
        { title: "التحاليل والأشعة", text: "اكتب ما يتوفر داخل المكان وما يُطلب من الخارج." },
        { title: "الاستشارة عن بُعد", text: "اكتب كيف تتم المكالمة وموعدها." },
      ] },
      { type: "steps", id: "visit", navLabel: "خطوات الزيارة", title: "ماذا يحدث في الزيارة", items: [
        { title: "الحجز", text: "ترسل اسمك واليوم المناسب، ونتصل لتأكيد الساعة." },
        { title: "الكشف", text: "تحضر قبل الموعد بعشر دقائق ومعك أي تقارير سابقة." },
        { title: "الخطة", text: "تخرج بخطة مكتوبة وموعد المتابعة." },
      ] },
      { type: "about", id: "about", navLabel: "عن المكان", title: "عن المكان", text: "اكتب هنا من يستقبل الزائر، ومؤهلاته، ومنذ متى يعمل المكان.", points: ["اكتب المؤهل والتخصص", "اكتب عدد سنوات الخبرة", "اكتب ما يميز المكان فعلًا"], image: "/demo/treatment-room.webp", imageAlt: "غرفة كشف مضيئة ومجهزة" },
      { type: "faq", id: "faq", navLabel: "أسئلة", title: "قبل أن تأتي", items: [
        { question: "كم سعر الكشف؟", answer: "اكتب السعر هنا، أو اكتب متى يعرفه الزائر." },
        { question: "هل تقبلون التأمين؟", answer: "اكتب أسماء شركات التأمين المتعاقد معها." },
        { question: "كيف ألغي الموعد؟", answer: "اكتب طريقة الإلغاء وآخر وقت له." },
      ] },
      { type: "contact", id: "contact", navLabel: "احجز موعدًا", title: "احجز موعدًا", text: "اكتب اسمك ورقمك واليوم المناسب. لا ترسل تفاصيل طبية في الرسالة.", showForm: true },
    ],
  },
  en: {
    description: "Visits and follow-ups at fixed times. See the hours and services, then book.",
    contact: contact.en,
    sections: [
      { type: "hero", id: "hero", variant: "split", title: "An exact time, not a long wait", text: "Choose the day that suits you. We confirm the time before you leave home.", primary: { label: "Book an appointment", href: "#contact" }, secondary: { label: "Services", href: "#services" }, image: "/demo/waiting-room.webp", imageAlt: "A bright waiting room with blue chairs" },
      { type: "features", id: "services", navLabel: "Services", title: "Services", text: "Edit this list to match what the place offers.", items: [
        { title: "First visit", text: "Write how long it takes and what it includes." },
        { title: "Follow-up", text: "Write how many days a follow-up stays free." },
        { title: "Tests and scans", text: "Write what is done on site and what is not." },
        { title: "Remote consultation", text: "Write how the call works and when." },
      ] },
      { type: "steps", id: "visit", navLabel: "Your visit", title: "What happens on a visit", items: [
        { title: "Booking", text: "You send your name and a day. We call to confirm the time." },
        { title: "Visit", text: "Come ten minutes early with any earlier reports." },
        { title: "Plan", text: "You leave with a written plan and a follow-up date." },
      ] },
      { type: "about", id: "about", navLabel: "About", title: "About us", text: "Write who receives visitors, their qualifications and how long the place has been open.", points: ["Write the qualification and speciality", "Write the years of experience", "Write what is truly different here"], image: "/demo/treatment-room.webp", imageAlt: "A bright, equipped treatment room" },
      { type: "faq", id: "faq", navLabel: "Questions", title: "Before you come", items: [
        { question: "How much is a visit?", answer: "Write the price, or when the visitor will know it." },
        { question: "Do you accept insurance?", answer: "Write the insurance companies you work with." },
        { question: "How do I cancel?", answer: "Write how to cancel and the latest time to do it." },
      ] },
      { type: "contact", id: "contact", navLabel: "Book", title: "Book an appointment", text: "Send your name, number and a day that suits you. Do not include medical details.", showForm: true },
    ],
  },
};
