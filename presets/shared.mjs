/** Demo contact details. `npm run check` in a site refuses to pass while they are still there. */
const common = { phone: "+20 100 000 0000", whatsapp: "201000000000", email: "hello@example.com", mapUrl: "" };

export const contact = {
  ar: { ...common, address: "اكتب عنوان النشاط هنا", hours: [{ days: "السبت إلى الخميس", time: "10 ص إلى 9 م" }, { days: "الجمعة", time: "2 م إلى 9 م" }] },
  en: { ...common, address: "Write the business address here", hours: [{ days: "Saturday to Thursday", time: "10 am to 9 pm" }, { days: "Friday", time: "2 pm to 9 pm" }] },
};
