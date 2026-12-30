// Arabic labels for the site's copy keys, so the dashboard reads as a form
// instead of a JSON tree. A key with no label falls back to its own path.

export const GROUPS = [
  { key: "topbar", label: "الشريط العلوي", hint: "السطر الرفيع فوق القائمة" },
  { key: "nav", label: "القائمة", hint: "روابط وأزرار القائمة" },
  { key: "hero", label: "الواجهة", hint: "الصورة والعنوان والفقرة التعريفية والأرقام" },
  { key: "clients", label: "العملاء", hint: "العنوان فوق شريط الشعارات" },
  { key: "services", label: "الخدمات", hint: "عناوين ونصوص صفوف الخدمات" },
  { key: "work", label: "قسم الأعمال", hint: "العنوان والفلاتر" },
  { key: "about", label: "نبذة", hint: "فقرة التعريف والأدوات والمهارات" },
  { key: "contact", label: "التواصل", hint: "قسم الدعوة للتواصل" },
  { key: "footer", label: "الفوتر", hint: "أسفل الصفحة" },
  { key: "case", label: "صفحة المشروع", hint: "مسميات داخل صفحة المشروع" },
  { key: "portraitAlt", label: "وصف صورة كريم", hint: "نص بديل للصورة" },
  { key: "opens", label: "تنبيه فتح رابط", hint: "يُقرأ لقارئ الشاشة" },
];

export const LABELS = {
  topbar: "نص الشريط العلوي",

  "nav.about": "رابط نبذة",
  "nav.services": "رابط الخدمات",
  "nav.work": "رابط الأعمال",
  "nav.talk": "زر لنتحدث",
  "nav.open": "فتح القائمة",
  "nav.close": "إغلاق القائمة",
  "nav.language": "تغيير اللغة",

  "hero.portrait": "شارة الصورة",
  "hero.role": "المسمى تحت الاسم",
  "hero.tag": "التاج أعلى العنوان",
  "hero.lines": "سطور العنوان الكبير",
  "hero.lead": "الفقرة التعريفية",
  "hero.stats": "عناوين الأرقام الثلاثة",
  "hero.note": "الملاحظة تحت الأرقام",
  "hero.connect": "عنوان صف السوشيال",

  "clients.tag": "التاج",
  "clients.title": "العنوان (الجزء الأول)",
  "clients.accent": "العنوان (الجزء الذهبي)",
  "clients.note": "الملاحظة تحت الشريط",

  "services.tag": "التاج",
  "services.title": "العنوان (الجزء الأول)",
  "services.accent": "العنوان (الجزء الذهبي)",
  "services.intro": "المقدمة",
  "services.items": "الخدمات",

  "work.tag": "التاج",
  "work.title": "العنوان (الجزء الأول)",
  "work.accent": "العنوان (الجزء الذهبي)",
  "work.filters": "أسماء الفلاتر",
  "work.filterLabel": "وصف الفلاتر لقارئ الشاشة",
  "work.view": "زر عرض المشروع",

  "about.tag": "التاج",
  "about.heading": "العنوان",
  "about.accent": "الجزء الذهبي من العنوان",
  "about.sub": "السطر تحت العنوان",
  "about.paragraph": "فقرة النبذة",
  "about.tools": "عنوان صندوق الأدوات",
  "about.toolSlot": "نص صندوق الأدوات",
  "about.skills": "المهارات",

  "contact.tag": "التاج",
  "contact.heading": "العنوان (الجزء الأول)",
  "contact.accent": "العنوان (الجزء الذهبي)",
  "contact.body": "الفقرة",
  "contact.connect": "عنوان السوشيال",
  "contact.phone": "مسمى الهاتف",
  "contact.studio": "مسمى الموقع",
  "contact.email": "مسمى البريد",

  "footer.role": "سطر التخصص",
  "footer.preview": "سطر الاستوديو",
  "footer.city": "المدينة",
  "footer.socials": "عنوان السوشيال",
  "footer.live": "وصف روابط التواصل",

  "case.back": "العودة للأعمال",
  "case.talk": "لنتحدث",
  "case.brandIdentity": "تصنيف المشروع",
  "case.project": "وصف المعاينة",
  "case.overview": "عنوان نبذة المشروع",
  "case.deliverables": "عنوان المخرجات",
  "case.client": "مسمى العميل",
  "case.role": "مسمى الدور",
  "case.year": "مسمى السنة",
  "case.inspect": "زر استعراض العمل",
  "case.next": "المشروع التالي",
  "case.nextImage": "الصورة التالية",
  "case.previousImage": "الصورة السابقة",
  "case.open": "زر فتح المشروع",
  "case.guestbook": "عنوان التعليقات",
  "case.placeholder": "نص المعاينة",
  "case.engagement": "التفاعل",
  "case.appreciated": "تم التقدير",
  "case.appreciate": "زر التقدير",
  "case.thanks": "رسالة الشكر",
  "case.subtitle": "السطر تحت العنوان",
  "case.close": "إغلاق العارض",

  portraitAlt: "وصف صورة كريم",
  opens: "تنبيه فتح رابط",
};

export const labelFor = (path) => LABELS[path] || path;

export const CATEGORY_LABELS = {
  Branding: "هوية بصرية",
  "Company Profiles": "ملفات الشركات",
  "Social Media Posters": "منشورات التواصل",
  "Real Estate": "عقارات",
};
