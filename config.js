window.APP_CONFIG = { // كائن الإعدادات العامة الذي تقرأه الصفحة
  SUPABASE_URL: "https://qnmtprrkwpyouisoimjk.supabase.co", // رابط مشروع Supabase السحابي
  SUPABASE_KEY: "sb_publishable_AAiMbULsNgt5lJfbatBR0Q_xa_Zjhdr", // المفتاح العام publishable للربط المحمي بسياسات RLS
  TABLE_NAME: "online_exam_results", // اسم جدول حفظ النتائج في Supabase
  PASS_SCORE: 60, // علامة النجاح من أصل 100
  EXAM_DURATION_MINUTES: 30, // مدة الاختبار بالدقائق (غيّر الرقم فقط للتعديل الفوري)
  WARNING_MINUTES: 5, // عدد الدقائق الأخيرة التي يتحوّل فيها لون المؤقت إلى تحذيري
  MAX_VIOLATIONS: 3, // عدد المخالفات المسموحة قبل قفل الاختبار نهائياً (تحذيران ثم قفل بالثالثة)
  VIOLATION_COOLDOWN_MS: 1200, // فترة تهدئة بالمللي ثانية لمنع احتساب الحدث الواحد كمخالفتين
  ENABLE_FULLSCREEN: true, // تفعيل وضع ملء الشاشة تلقائياً عند بدء الاختبار
  ENABLE_ANTI_CHEAT: true, // تفعيل رصد تبديل التبويب ومغادرة النافذة والخروج من ملء الشاشة
  ENABLE_BLOCK_SHORTCUTS: true // تفعيل منع الكليك يمين والنسخ والاختصارات أثناء الاختبار
}; // نهاية كائن الإعدادات