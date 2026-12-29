(function () { // تغليف الكود بدالة فورية لحماية المتغيرات من التداخل
  const CFG = window.APP_CONFIG || {}; // قراءة الإعدادات من ملف config.js
  const QUESTIONS = window.EXAM_QUESTIONS || []; // قراءة مصفوفة الأسئلة من questions.js
  const PASS_SCORE = Number(CFG.PASS_SCORE || 60); // علامة النجاح من الإعدادات أو 60 افتراضياً
  const DURATION_MINUTES = Number(CFG.EXAM_DURATION_MINUTES || 30); // مدة الاختبار بالدقائق من config.js
  const DURATION_MS = DURATION_MINUTES * 60 * 1000; // تحويل مدة الاختبار إلى مللي ثانية لدقة المؤقت
  const WARNING_MS = Number(CFG.WARNING_MINUTES || 5) * 60 * 1000; // وقت بدء التحذير البرتقالي بالمللي ثانية
  const MAX_VIOLATIONS = Number(CFG.MAX_VIOLATIONS || 3); // عدد المخالفات الأقصى قبل القفل
  const VIOLATION_COOLDOWN_MS = Number(CFG.VIOLATION_COOLDOWN_MS || 1200); // فاصل التهدئة لمنع الحساب المزدوج
  const ENABLE_FULLSCREEN = CFG.ENABLE_FULLSCREEN !== false; // حالة تفعيل ملء الشاشة تلقائياً
  const ENABLE_ANTI_CHEAT = CFG.ENABLE_ANTI_CHEAT !== false; // حالة تفعيل رصد الغش والمخالفات
  const ENABLE_BLOCK_SHORTCUTS = CFG.ENABLE_BLOCK_SHORTCUTS !== false; // حالة تفعيل منع الكليك يمين والنسخ والاختصارات
  const SECONDS_PER_Q = Math.round((DURATION_MINUTES * 60) / (QUESTIONS.length || 100)); // حساب متوسط الثواني لكل سؤال لعرضه بالتعليمات

  const I18N = { // قاموس جميع النصوص باللغتين العربية والإنكليزية
    ar: { // نصوص اللغة العربية
      pageTitle: "IIDVLMS — بوابة الاختبار النظري", // عنوان التبويب
      siteTitle: "بوابة الاختبار النظري للقيادة", // عنوان الموقع
      siteSubtitle: `${QUESTIONS.length} سؤال (50 إشارات ومرور + 50 ميكانيك) — النجاح من ${PASS_SCORE}/${QUESTIONS.length} — المدة ${DURATION_MINUTES} دقيقة`, // العنوان الفرعي الديناميكي
      langBtn: "EN", // نص زر تبديل اللغة
      startTitle: "ابدأ الاختبار النظري", // عنوان بطاقة البدء
      startDesc: `أدخل الرقم الوطني فقط لبدء الاختبار. كل سؤال عليه علامة واحدة (المجموع من ${QUESTIONS.length})، وتحتاج على الأقل ${PASS_SCORE} إجابة صحيحة للنجاح.`, // وصف بطاقة البدء
      chipTotal: `${QUESTIONS.length} سؤال`, // شارة عدد الأسئلة
      chipSigns: "50 إشارات ومرور", // شارة الإشارات
      chipMech: "50 ميكانيك", // شارة الميكانيك
      chipDuration: `المدة: ${DURATION_MINUTES} دقيقة`, // شارة المدة
      chipPass: `النجاح: ${PASS_SCORE} / ${QUESTIONS.length}`, // شارة النجاح
      nationalNoLabel: "الرقم الوطني", // تسمية خانة الرقم الوطني
      nationalNoPlaceholder: "أدخل الرقم الوطني", // النص التوضيحي داخل الخانة بدون أي مثال
      startBtn: "بدء الاختبار", // زر البدء
      errNationalEmpty: "يُرجى إدخال الرقم الوطني أولاً.", // خطأ الفراغ
      instructionsTitle: "تعليمات وتحذيرات الاختبار", // عنوان صندوق التعليمات
      instructionsSubtitle: "يُرجى قراءتها بعناية قبل إدخال الرقم الوطني والبدء", // وصف صندوق التعليمات
      rules: [ // قائمة بنود التعليمات الديناميكية
        { warn: false, text: `يتكون الاختبار من ${QUESTIONS.length} سؤال (50 إشارات ومرور + 50 ميكانيك)، وعلامة النجاح ${PASS_SCORE}/${QUESTIONS.length}.` }, // بند عدد الأسئلة
        { warn: false, text: `مدة الاختبار ${DURATION_MINUTES} دقيقة تبدأ فوراً عند الضغط على «بدء الاختبار» (حوالي ${SECONDS_PER_Q} ثانية لكل سؤال).` }, // بند المدة
        { warn: false, text: "عند البدء يُفتح الاختبار بوضع ملء الشاشة تلقائياً، ويمكنك الرجوع للوضع العادي بعد الانتهاء أو القفل." }, // بند ملء الشاشة
        { warn: true, text: `تبديل التبويب أو مغادرة النافذة أو الخروج من ملء الشاشة يُحتسب مخالفة: تحذيران أولاً، وعند المخالفة رقم ${MAX_VIOLATIONS} يُقفل الاختبار نهائياً.` }, // بند المخالفات
        { warn: true, text: "أثناء الاختبار يتم تعطيل الكليك يمين والنسخ واللصق والاختصارات، ويظهر تنبيه عند محاولة إغلاق أو تحديث الصفحة." }, // بند القيود
        { warn: true, text: "عند انتهاء الوقت تتوقف الأسئلة ويظهر خياران: قفل الاختبار بدون إرسال، أو إرسال الإجابات الحالية وإغلاق." } // بند انتهاء الوقت
      ], // نهاية قائمة البنود
      applicantLabel: "الرقم الوطني:", // تسمية الرقم الوطني أثناء الاختبار
      answeredLabel: "تمت الإجابة على:", // تسمية عداد الأسئلة
      catSigns: "إشارات ومرور", // اسم قسم الإشارات
      catMechanics: "ميكانيك", // اسم قسم الميكانيك
      qLabel: "سؤال", // بادئة رقم السؤال
      stateCorrect: "صحيح ✓ (+1)", // شارة السؤال الصحيح
      stateWrong: "خطأ ✗ (0)", // شارة السؤال الخطأ
      correctTag: "✓ الإجابة الصحيحة", // وسم الإجابة الصحيحة
      submitHint: `تأكد من الإجابة على جميع الأسئلة الـ ${QUESTIONS.length} ثم اضغط تسليم الاختبار.`, // تلميح قبل التسليم
      submitBtn: "تسليم الاختبار وإرسال النتيجة", // زر التسليم
      errUnanswered: (n) => `بقي ${n} سؤالاً بدون إجابة — تم تحديدها باللون الأصفر.`, // خطأ الأسئلة غير المحلولة
      badgePass: "ناجح — PASS", // شارة النجاح
      badgeFail: "راسب — FAIL", // شارة الرسوب
      headPass: "مبارك! لقد اجتزت الاختبار النظري بنجاح.", // رسالة النجاح
      headFail: `للأسف لم تصل إلى علامة النجاح (${PASS_SCORE}/${QUESTIONS.length}). يمكنك مراجعة أخطائك بالأسفل.`, // رسالة الرسوب
      statCorrectLabel: "الإجابات الصحيحة", // عنوان إحصائية الصحيح
      statSignsLabel: "قسم الإشارات", // عنوان إحصائية الإشارات
      statMechLabel: "قسم الميكانيك", // عنوان إحصائية الميكانيك
      statPassLabel: "علامة النجاح", // عنوان إحصائية النجاح
      syncSending: "جاري إرسال النتيجة إلى دائرة الترخيص...", // حالة الإرسال الجاري
      syncOk: "تم إرسال نتيجتك بنجاح إلى دائرة الترخيص — يُرجى مراجعة الموظف لاعتمادها.", // حالة نجاح الإرسال
      syncConfigMissing: "لم يتم ضبط رابط أو مفتاح Supabase في ملف config.js بعد.", // حالة نقص الإعدادات
      syncFail: (msg) => `تعذّر إرسال النتيجة حالياً (${msg}). اضغط إعادة الإرسال عند عودة الإنترنت.`, // حالة فشل الإرسال
      retrySendBtn: "إعادة إرسال النتيجة", // زر إعادة الإرسال
      newExamBtn: "اختبار جديد لمتقدم آخر", // زر اختبار جديد
      exitFsBtn: "العودة لوضع الشاشة العادية", // نص زر الخروج من ملء الشاشة
      exitFsTopBtn: "شاشة عادية", // نص زر الشريط العلوي المختصر
      normalScreenActive: "الوضع العادي مفعّل ✓", // نص الزر عندما تكون الشاشة أصلاً بالوضع العادي
      warnTitle: (n) => `تحذير مخالفة (${n} من ${MAX_VIOLATIONS})`, // عنوان نافذة التحذير
      warnReasonTab: "تم رصد تبديل التبويب أو إخفاء صفحة الاختبار.", // سبب تبديل التبويب
      warnReasonBlur: "تم رصد مغادرة نافذة الاختبار أو التبديل إلى برنامج آخر.", // سبب مغادرة النافذة
      warnReasonFs: "تم رصد الخروج من وضع ملء الشاشة أثناء الاختبار.", // سبب الخروج من ملء الشاشة
      warnFollowup: (left) => `تبقّى لديك ${left === 1 ? "محاولة أخيرة فقط" : `${left} محاولات`} قبل قفل الاختبار نهائياً بدون إرسال.`, // تحذير المحاولات المتبقية
      resumeExamBtn: "العودة للاختبار وتفعيل ملء الشاشة", // زر استكمال الاختبار
      timeoutTitle: "انتهى وقت الاختبار!", // عنوان نافذة انتهاء الوقت
      timeoutMessage: `انتهت مدة الاختبار (${DURATION_MINUTES} دقيقة) وتم إيقاف الإجابات. اختر الإجراء المطلوب:`, // نص نافذة انتهاء الوقت
      timeoutLockOnlyBtn: "قفل الاختبار بدون إرسال", // نص الزر الأول
      timeoutSubmitBtn: "إرسال الإجابات الحالية وإغلاق", // نص الزر الثاني
      lockTitleViolations: "تم قفل الاختبار بسبب المخالفات", // عنوان القفل بسبب الغش
      lockMsgViolations: `تجاوزت الحد المسموح به للمخالفات (${MAX_VIOLATIONS} مخالفات). تم إغلاق الأسئلة وإعادة الشاشة للوضع العادي دون إرسال أي نتيجة.`, // شرح القفل بسبب المخالفات
      lockTitleTimeout: "تم قفل الاختبار لانتهاء الوقت", // عنوان القفل بعد انتهاء الوقت
      lockMsgTimeout: `انتهى وقت الاختبار (${DURATION_MINUTES} دقيقة) وتم اختيار إغلاق الاختبار دون إرسال أي نتيجة. أُعيدت الشاشة للوضع العادي.`, // شرح القفل بعد انتهاء الوقت
      lockModalCloseBtn: "عرض الصفحة المقفلة", // زر إغلاق نافذة القفل فقط
      beforeUnloadMsg: "الاختبار قيد التنفيذ! مغادرة أو تحديث الصفحة سيؤدي لفقدان تقدمك.", // رسالة تحذير الإغلاق والتحديث
      footerText: "IIDVLMS — النظام الذكي المتكامل لإدارة رخص القيادة والمركبات" // نص التذييل
    }, // نهاية نصوص العربية
    en: { // نصوص اللغة الإنكليزية
      pageTitle: "IIDVLMS — Theory Exam Portal", // عنوان التبويب
      siteTitle: "Driving Theory Exam Portal", // عنوان الموقع
      siteSubtitle: `${QUESTIONS.length} Questions (50 Traffic Signs + 50 Mechanics) — Pass: ${PASS_SCORE}/${QUESTIONS.length} — Duration: ${DURATION_MINUTES} min`, // العنوان الفرعي
      langBtn: "عربي", // زر التبديل للعربية
      startTitle: "Start the Theory Exam", // عنوان البدء
      startDesc: `Enter your national number only to begin. Each question is worth 1 point (total ${QUESTIONS.length}). At least ${PASS_SCORE} correct answers are required to pass.`, // وصف البدء
      chipTotal: `${QUESTIONS.length} Questions`, // شارة عدد الأسئلة
      chipSigns: "50 Signs & Traffic", // شارة الإشارات
      chipMech: "50 Mechanics", // شارة الميكانيك
      chipDuration: `Duration: ${DURATION_MINUTES} min`, // شارة المدة
      chipPass: `Pass Mark: ${PASS_SCORE} / ${QUESTIONS.length}`, // شارة النجاح
      nationalNoLabel: "National Number", // تسمية الحقل
      nationalNoPlaceholder: "Please enter your national number", // النص التوضيحي الإنكليزي بدون أي رقم مثال
      startBtn: "Start Exam", // زر البدء
      errNationalEmpty: "Please enter your national number first.", // خطأ الفراغ
      instructionsTitle: "Exam Instructions & Warnings", // عنوان التعليمات
      instructionsSubtitle: "Please read carefully before entering your national number", // وصف التعليمات
      rules: [ // قائمة بنود التعليمات بالإنكليزية
        { warn: false, text: `The exam contains ${QUESTIONS.length} questions (50 Signs + 50 Mechanics). Passing score is ${PASS_SCORE}/${QUESTIONS.length}.` }, // بند العدد
        { warn: false, text: `Exam duration is ${DURATION_MINUTES} minutes, starting immediately after clicking Start Exam (~${SECONDS_PER_Q} seconds per question).` }, // بند المدة
        { warn: false, text: "Fullscreen mode activates automatically on start, and you can return to normal screen after finishing or locking." }, // بند ملء الشاشة
        { warn: true, text: `Switching tabs, leaving the window, or exiting fullscreen counts as a violation: 2 warnings, then exam locks permanently on violation #${MAX_VIOLATIONS}.` }, // بند المخالفات
        { warn: true, text: "Right-click, copy/paste, and keyboard shortcuts are disabled during the exam, and closing/refreshing triggers a warning." }, // بند القيود
        { warn: true, text: "When time reaches 00:00, answers freeze and two buttons appear: lock without sending, or submit current answers and close." } // بند انتهاء الوقت
      ], // نهاية قائمة البنود
      applicantLabel: "National No.:", // تسمية الرقم الوطني
      answeredLabel: "Answered:", // تسمية التقدم
      catSigns: "Signs & Traffic", // قسم الإشارات
      catMechanics: "Mechanics", // قسم الميكانيك
      qLabel: "Q", // بادئة السؤال
      stateCorrect: "Correct ✓ (+1)", // شارة الصحيح
      stateWrong: "Wrong ✗ (0)", // شارة الخطأ
      correctTag: "✓ Correct Answer", // وسم الصحيح
      submitHint: `Make sure all ${QUESTIONS.length} questions are answered before submitting.`, // تلميح التسليم
      submitBtn: "Submit Exam & Send Result", // زر التسليم
      errUnanswered: (n) => `${n} question(s) are unanswered — highlighted in amber.`, // خطأ النقص
      badgePass: "PASS", // شارة النجاح
      badgeFail: "FAIL", // شارة الرسوب
      headPass: "Congratulations! You passed the theory exam.", // رسالة النجاح
      headFail: `You did not reach the passing score (${PASS_SCORE}/${QUESTIONS.length}). Review your mistakes below.`, // رسالة الرسوب
      statCorrectLabel: "Correct Answers", // عنوان الصحيح
      statSignsLabel: "Signs Section", // عنوان الإشارات
      statMechLabel: "Mechanics Section", // عنوان الميكانيك
      statPassLabel: "Passing Score", // عنوان النجاح
      syncSending: "Sending your result to the licensing office...", // حالة الإرسال
      syncOk: "Your result has been sent successfully — please see the officer for confirmation.", // نجاح الإرسال
      syncConfigMissing: "Supabase URL or public key is not configured in config.js yet.", // نقص الإعدادات
      syncFail: (msg) => `Could not send result right now (${msg}). Click Retry once online.`, // فشل الإرسال
      retrySendBtn: "Retry Send", // إعادة الإرسال
      newExamBtn: "New Exam for Another Applicant", // اختبار جديد
      exitFsBtn: "Return to Normal Screen", // زر الخروج من ملء الشاشة
      exitFsTopBtn: "Normal Screen", // زر الشريط العلوي
      normalScreenActive: "Normal Screen Active ✓", // حالة الوضع العادي
      warnTitle: (n) => `Violation Warning (${n} of ${MAX_VIOLATIONS})`, // عنوان التحذير
      warnReasonTab: "Switching tabs or hiding the exam page was detected.", // سبب تبديل التبويب
      warnReasonBlur: "Leaving the exam window or switching applications was detected.", // سبب مغادرة النافذة
      warnReasonFs: "Exiting fullscreen mode during the exam was detected.", // سبب الخروج من ملء الشاشة
      warnFollowup: (left) => `You have ${left} remaining ${left === 1 ? "warning" : "warnings"} before the exam locks permanently without sending.`, // المتبقي قبل القفل
      resumeExamBtn: "Return to Exam & Fullscreen", // زر الاستكمال
      timeoutTitle: "Time Is Up!", // عنوان انتهاء الوقت
      timeoutMessage: `The ${DURATION_MINUTES}-minute time limit has expired and inputs are frozen. Choose an action:`, // نص انتهاء الوقت
      timeoutLockOnlyBtn: "Lock Exam Without Sending", // الزر الأول
      timeoutSubmitBtn: "Submit Current Answers & Close", // الزر الثاني
      lockTitleViolations: "Exam Locked Due to Violations", // عنوان القفل بالمخالفات
      lockMsgViolations: `You exceeded the maximum allowed violations (${MAX_VIOLATIONS}). Answers are locked and normal screen is restored without sending a result.`, // شرح القفل بالمخالفات
      lockTitleTimeout: "Exam Locked — Time Expired", // عنوان القفل بانتهاء الوقت
      lockMsgTimeout: `The ${DURATION_MINUTES}-minute exam timer expired and you chose to close without sending a result. Normal screen is restored.`, // شرح القفل بالوقت
      lockModalCloseBtn: "View Locked Page", // زر عرض الصفحة المقفلة
      beforeUnloadMsg: "The exam is in progress! Leaving or refreshing may lose your progress.", // رسالة التحذير عند الإغلاق
      footerText: "IIDVLMS — Intelligent Integrated Driving & Vehicle License Management System" // نص التذييل
    } // نهاية الإنكليزية
  }; // نهاية القاموس

  let lang = "ar"; // اللغة النشطة حالياً
  let nationalNo = ""; // الرقم الوطني للمتقدم الحالي
  let answers = {}; // خريطة إجابات الطالب بصيغة { رقم السؤال: رقم الخيار }
  let examState = "IDLE"; // حالة الاختبار: IDLE | ACTIVE | TIMEOUT | LOCKED | SUBMITTED
  let lockReason = ""; // سبب القفل: "" | "violations" | "timeout"
  let lastWarningReasonKey = "warnReasonTab"; // مفتاح آخر سبب مخالفة لتحديث النص عند تغيير اللغة
  let isSubmitted = false; // هل تم تسليم الاختبار وتصحيحه؟
  let lastPayload = null; // كائن النتيجة المرسل لـ Supabase
  let isSending = false; // حماية لمنع إرسال طلبين بنفس اللحظة
  let syncState = "idle"; // حالة المزامنة: idle | sending | ok | err | config
  let syncErrText = ""; // نص الخطأ إن فشل الإرسال
  let endTimeMs = 0; // لحظة انتهاء المؤقت بالمللي ثانية
  let timerIntervalId = null; // معرّف مؤقت setInterval لإيقافه عند الحاجة
  let violationCount = 0; // عدّاد المخالفات الحالية
  let lastViolationAt = 0; // وقت آخر مخالفة لحساب فترة التهدئة
  let enteredFullscreenOnce = false; // لمعرفة هل دخل المتصفح وضع ملء الشاشة فعلاً

  const el = (id) => document.getElementById(id); // دالة مختصرة لجلب العناصر بالمعرّف

  function t() { // دالة ترجع نصوص اللغة الحالية
    return I18N[lang]; // إرجاع فرع اللغة النشطة
  } // نهاية الدالة

  function formatTime(ms) { // تحويل المللي ثانية إلى صيغة MM:SS
    const totalSec = Math.max(0, Math.ceil(ms / 1000)); // تقريب الثواني المتبقية ومنع القيم السالبة
    const mins = Math.floor(totalSec / 60); // حساب الدقائق
    const secs = totalSec % 60; // حساب الثواني المتبقية
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`; // تنسيق بصفرين مثل 09:05
  } // نهاية دالة تنسيق الوقت

  function isInFullscreen() { // التحقق هل المتصفح حالياً بوضع ملء الشاشة
    return Boolean(document.fullscreenElement || document.webkitFullscreenElement); // دعم المتصفحات القياسية وWebKit
  } // نهاية التحقق

  function requestFullscreenSafe() { // تفعيل ملء الشاشة بطريقة آمنة لا تكسر البرنامج
    if (!ENABLE_FULLSCREEN || isInFullscreen()) return; // عدم التنفيذ إذا كان معطلاً أو مفعلاً أصلاً
    const root = document.documentElement; // عنصر الصفحة الكامل
    const fn = root.requestFullscreen || root.webkitRequestFullscreen; // اختيار الدالة المتوفرة بالمتصفح
    if (!fn) return; // تجاهل بهدوء لو المتصفح لا يدعمها
    try { // محاولة تفعيل ملء الشاشة
      const res = fn.call(root); // تنفيذ الطلب
      if (res && typeof res.catch === "function") res.catch(() => {}); // منع أخطاء Console إذا رفض المتصفح الطلب
    } catch (_) { /* تجاهل الخطأ في المتصفحات غير الداعمة */ } // حماية من أي استثناء
  } // نهاية تفعيل ملء الشاشة

  function exitFullscreenSafe() { // الخروج من ملء الشاشة وإعادة أزرار المتصفح للوضع الطبيعي
    if (!isInFullscreen()) return; // عدم التنفيذ إذا كانت الشاشة أصلاً بالوضع العادي
    const fn = document.exitFullscreen || document.webkitExitFullscreen; // اختيار دالة الخروج المتوفرة
    if (!fn) return; // تجاهل لو غير متوفرة
    try { // محاولة الخروج
      const res = fn.call(document); // تنفيذ الخروج
      if (res && typeof res.catch === "function") res.catch(() => {}); // تجنب تحذير الوعد المرفوض
    } catch (_) { /* تجاهل الخطأ */ } // حماية من الاستثناء
  } // نهاية الخروج من ملء الشاشة

  function updateFullscreenButtons() { // تحديث حالة ونص أزرار العودة للشاشة العادية
    const tr = t(); // قراءة نصوص اللغة الحالية
    const inFs = isInFullscreen(); // فحص حالة ملء الشاشة
    const showTopBtn = inFs && (examState === "SUBMITTED" || examState === "LOCKED"); // إظهار الزر العلوي فقط بعد الانتهاء أو القفل أثناء ملء الشاشة
    el("exitFullscreenTopBtn").classList.toggle("hidden", !showTopBtn); // إظهار أو إخفاء الزر العلوي
    el("exitFullscreenTopBtn").textContent = tr.exitFsTopBtn; // تحديث نص الزر العلوي

    ["resultExitFsBtn", "lockedExitFsBtn", "lockModalExitFsBtn"].forEach((id) => { // المرور على أزرار العودة للشاشة العادية
      const btn = el(id); // جلب الزر
      if (!btn) return; // تجاهل إن لم يوجد
      btn.textContent = inFs ? tr.exitFsBtn : tr.normalScreenActive; // تغيير النص حسب حالة الشاشة
      btn.disabled = !inFs; // تعطيل الزر تلقائياً إذا عادت الشاشة للوضع الطبيعي
    }); // نهاية تحديث الأزرار
  } // نهاية الدالة

  function renderInstructions() { // تعبئة قائمة التعليمات والتحذيرات ديناميكياً
    const list = el("instructionsList"); // جلب عنصر القائمة
    list.innerHTML = ""; // تفريغ البنود القديمة عند تبديل اللغة
    t().rules.forEach((rule, i) => { // المرور على كل بند تعليمات
      const li = document.createElement("li"); // إنشاء عنصر بند
      const dot = document.createElement("span"); // إنشاء شارة الرقم
      dot.className = rule.warn ? "rule-dot warn" : "rule-dot"; // تلوين تحذيري للبنود الحساسة
      dot.textContent = rule.warn ? "!" : String(i + 1); // إظهار علامة تعجب أو رقم البند
      const text = document.createElement("span"); // إنشاء نص البند
      text.textContent = rule.text; // وضع نص البند
      li.appendChild(dot); // إضافة الشارة للبند
      li.appendChild(text); // إضافة النص للبند
      list.appendChild(li); // إضافة البند للقائمة
    }); // نهاية الحلقة
  } // نهاية دالة التعليمات

  function updateViolationUI() { // تحديث شارة عدّاد المخالفات في الشريط العلوي
    const badge = el("violationBadge"); // جلب شارة المخالفات
    badge.textContent = `${violationCount} / ${MAX_VIOLATIONS}`; // عرض العدد من الإجمالي
    badge.classList.remove("has-warning", "is-locked"); // إزالة الحالات اللونية السابقة
    if (violationCount >= MAX_VIOLATIONS) badge.classList.add("is-locked"); // تلوين أحمر عند الوصول للقفل
    else if (violationCount > 0) badge.classList.add("has-warning"); // تلوين برتقالي بعد أي تحذير
  } // نهاية تحديث المخالفات

  function updateTimerUI() { // تحديث نص ولون شارة المؤقت التنازلي
    const badge = el("timerBadge"); // جلب شارة المؤقت
    const remaining = examState === "ACTIVE" ? endTimeMs - Date.now() : (examState === "TIMEOUT" ? 0 : DURATION_MS); // حساب الوقت المتبقي الفعلي
    badge.textContent = formatTime(remaining); // عرض الوقت بصيغة دقائق وثوانٍ
    badge.classList.remove("warning", "critical"); // تصفير ألوان التحذير السابقة
    if (examState === "ACTIVE") { // تلوين فقط أثناء الاختبار النشط
      if (remaining <= 60 * 1000) badge.classList.add("critical"); // أحمر نابض في آخر دقيقة
      else if (remaining <= WARNING_MS) badge.classList.add("warning"); // برتقالي في آخر دقائق التحذير
    } // نهاية شرط النشاط
  } // نهاية تحديث المؤقت

  function stopTimer() { // إيقاف مؤقت العد التنازلي
    if (timerIntervalId !== null) { // التحقق هل المؤقت يعمل حالياً
      clearInterval(timerIntervalId); // إيقاف التكرار
      timerIntervalId = null; // تصفير المعرّف
    } // نهاية التحقق
  } // نهاية إيقاف المؤقت

  function startTimer() { // بدء مؤقت الاختبار بدقة عالية
    stopTimer(); // ضمان عدم وجود مؤقت سابق يعمل
    endTimeMs = Date.now() + DURATION_MS; // تثبيت لحظة النهاية الحقيقية لمنع تأخير المتصفح
    updateTimerUI(); // تحديث الشارة فوراً عند البدء
    timerIntervalId = setInterval(() => { // فحص الوقت المتبقي كل ربع ثانية
      if (examState !== "ACTIVE") { // إيقاف المؤقت لو لم يعد الاختبار نشطاً
        stopTimer(); // تنظيف المؤقت
        return; // خروج
      } // نهاية الفحص
      const remaining = endTimeMs - Date.now(); // حساب الفرق الفعلي بين الآن ولحظة النهاية
      if (remaining <= 0) { // التحقق من انتهاء الوقت تماماً
        el("timerBadge").textContent = "00:00"; // تثبيت العرض على صفر
        el("timerBadge").classList.add("critical"); // تثبيت اللون الأحمر
        handleTimeout(); // استدعاء إجراء انتهاء الوقت بالزرين
        return; // خروج
      } // نهاية شرط انتهاء الوقت
      updateTimerUI(); // تحديث المؤقت على الشاشة
    }, 250); // فاصل ربع ثانية لسلاسة التحديث
  } // نهاية بدء المؤقت

  function stopExamProtection() { // إيقاف المؤقت ومنع التحديد وجميع قيود الحماية
    stopTimer(); // إيقاف المؤقت
    document.body.classList.remove("exam-protected"); // السماح بتحديد النصوص مجدداً بعد انتهاء الاختبار
  } // نهاية إيقاف الحماية

  function disableAllQuestionInputs() { // قفل كل أزرار الإجابات وزر التسليم دون كشف الحل
    el("questionsGrid").querySelectorAll('input[type="radio"]').forEach((r) => { // المرور على كل اختيارات الراديو
      r.disabled = true; // تعطيل الاختيار
    }); // نهاية تعطيل الراديو
    el("questionsGrid").querySelectorAll(".option-label").forEach((lbl) => { // المرور على تسميات الخيارات
      lbl.classList.add("locked"); // تطبيق مظهر القفل
    }); // نهاية تجميل القفل
    el("submitBtn").disabled = true; // تعطيل زر التسليم
  } // نهاية قفل الإدخالات

  function updateWarningModalText() { // تحديث نص نافذة التحذير حسب آخر سبب واللغة
    const tr = t(); // جلب نصوص اللغة
    const left = Math.max(0, MAX_VIOLATIONS - violationCount); // حساب التحذيرات المتبقية
    el("warningCountBadge").textContent = `${violationCount} / ${MAX_VIOLATIONS}`; // تحديث رقم المخالفة
    el("warningTitle").textContent = tr.warnTitle(violationCount); // تحديث العنوان
    el("warningMessage").textContent = `${tr[lastWarningReasonKey]} ${tr.warnFollowup(left)}`; // دمج السبب مع المتبقي
    el("resumeExamBtn").textContent = tr.resumeExamBtn; // تحديث نص زر الاستكمال
  } // نهاية تحديث التحذير

  function updateLockUI() { // تحديث نصوص شاشة وشريط القفل النهائي
    const tr = t(); // نصوص اللغة الحالية
    const isViol = lockReason === "violations"; // التحقق من سبب القفل
    const title = isViol ? tr.lockTitleViolations : tr.lockTitleTimeout; // اختيار العنوان المناسب
    const msg = isViol ? tr.lockMsgViolations : tr.lockMsgTimeout; // اختيار الوصف المناسب
    el("lockedBannerTitle").textContent = title; // تعبئة عنوان الشريط
    el("lockedBannerText").textContent = msg; // تعبئة وصف الشريط
    el("lockedNewExamBtn").textContent = tr.newExamBtn; // تعبئة زر اختبار جديد بالشريط
    el("lockModalTitle").textContent = title; // تعبئة عنوان النافذة
    el("lockModalMessage").textContent = msg; // تعبئة وصف النافذة
    el("lockModalCloseBtn").textContent = tr.lockModalCloseBtn; // تعبئة زر عرض الصفحة
    el("lockModalNewBtn").textContent = tr.newExamBtn; // تعبئة زر اختبار جديد بالنافذة
  } // نهاية تحديث القفل

  function updateTimeoutModalText() { // تحديث نصوص نافذة انتهاء الوقت
    const tr = t(); // نصوص اللغة
    el("timeoutTitle").textContent = tr.timeoutTitle; // العنوان
    el("timeoutMessage").textContent = tr.timeoutMessage; // الشرح
    el("timeoutLockOnlyBtn").textContent = tr.timeoutLockOnlyBtn; // نص زر القفل بدون إرسال
    el("timeoutSubmitBtn").textContent = tr.timeoutSubmitBtn; // نص زر الإرسال والإغلاق
  } // نهاية تحديث نافذة الوقت

  function lockExam(reason) { // دالة موحّدة لقفل الاختبار نهائياً بدون إرسال نتيجة
    examState = "LOCKED"; // تعيين الحالة إلى مقفل
    lockReason = reason; // حفظ سبب القفل (مخالفات أو انتهاء وقت)
    stopExamProtection(); // إيقاف المؤقت وإزالة قيود التحديد
    disableAllQuestionInputs(); // تعطيل كل الإجابات وزر التسليم
    el("warningModal").classList.add("hidden"); // إخفاء نافذة التحذير إن كانت مفتوحة
    el("timeoutModal").classList.add("hidden"); // إخفاء نافذة الوقت إن كانت مفتوحة
    el("submitArea").classList.add("hidden"); // إخفاء منطقة التسليم
    el("lockedBanner").classList.remove("hidden"); // إظهار شريط القفل أعلى الصفحة
    updateLockUI(); // تعبئة نصوص القفل
    updateViolationUI(); // تحديث شارة المخالفات
    el("lockModal").classList.remove("hidden"); // إظهار نافذة القفل النهائي
    exitFullscreenSafe(); // إعادة المتصفح للحجم الطبيعي تلقائياً بعد القفل
    updateFullscreenButtons(); // تحديث أزرار العودة للشاشة العادية
  } // نهاية دالة القفل

  function handleTimeout() { // تنفيذ إجراء انتهاء الوقت (00:00)
    if (examState !== "ACTIVE") return; // حماية من الاستدعاء المكرر
    examState = "TIMEOUT"; // تحويل الحالة إلى انتهاء الوقت
    stopExamProtection(); // إيقاف المؤقت ورفع قيد التحديد عن النوافذ
    disableAllQuestionInputs(); // تجميد كل الأسئلة وزر التسليم فوراً
    el("warningModal").classList.add("hidden"); // إخفاء أي تحذير مفتوح
    updateTimeoutModalText(); // تحديث نصوص النافذة باللغة الحالية
    el("timeoutModal").classList.remove("hidden"); // إظهار نافذة انتهاء الوقت مع الزرين
  } // نهاية إجراء انتهاء الوقت

  function registerViolation(reasonKey) { // تسجيل مخالفة وتطبيق التحذير أو القفل الثالث
    if (!ENABLE_ANTI_CHEAT || examState !== "ACTIVE") return; // تجاهل إذا كانت المراقبة معطلة أو الاختبار غير نشط
    if (!el("warningModal").classList.contains("hidden")) return; // عدم مضاعفة العد بينما نافذة التحذير مفتوحة أصلاً
    const now = Date.now(); // قراءة الوقت الحالي
    if (now - lastViolationAt < VIOLATION_COOLDOWN_MS) return; // تجاهل أي حدث مزدوج قريب جداً
    lastViolationAt = now; // تحديث لحظة آخر مخالفة
    violationCount += 1; // زيادة عدّاد المخالفات بواحدة
    lastWarningReasonKey = reasonKey; // حفظ مفتاح السبب
    updateViolationUI(); // تحديث شارة المخالفات فوراً
    if (violationCount >= MAX_VIOLATIONS) { // التحقق هل وصل الطالب للمخالفة الثالثة
      lockExam("violations"); // قفل الاختبار نهائياً وإعادة الشاشة للوضع الطبيعي
      return; // خروج
    } // نهاية شرط القفل
    updateWarningModalText(); // تجهيز نص التحذير
    el("warningModal").classList.remove("hidden"); // إظهار نافذة التحذير المخصصة
  } // نهاية تسجيل المخالفة

  function calculateAndSubmitPayload(forceExitFullscreen) { // حساب العلامة الحالية وإرسالها لـ Supabase
    let signsCorrect = 0; // عدّاد إجابات الإشارات الصحيحة
    let mechanicsCorrect = 0; // عدّاد إجابات الميكانيك الصحيحة
    QUESTIONS.forEach((q) => { // المرور على كل الأسئلة الـ 100
      if (answers[q.id] === q.ans) { // الأسئلة غير المحلولة قيمتها undefined ولا تساوي الجواب فتُحسب 0 تلقائياً
        if (q.category === "signs") signsCorrect++; // زيادة الإشارات
        else mechanicsCorrect++; // زيادة الميكانيك
      } // نهاية الفحص
    }); // نهاية الحلقة
    const totalCorrect = signsCorrect + mechanicsCorrect; // مجموع الإجابات الصحيحة
    const totalScore = totalCorrect; // علامة واحدة لكل سؤال (متوافق تماماً مع قيود CHECK)
    lastPayload = { // تجهيز كائن JSON للإرسال إلى Supabase
      national_no: nationalNo, // الرقم الوطني
      signs_score: signsCorrect, // علامة الإشارات من 50
      mechanics_score: mechanicsCorrect, // علامة الميكانيك من 50
      correct_count: totalCorrect, // عدد الإجابات الصحيحة من 100
      total_score: totalScore, // المجموع النهائي من 100
      passed: totalScore >= PASS_SCORE, // حالة النجاح أو الرسوب
      is_consumed: false, // تكون غير مستهلكة حتى يسحبها الديسكتوب
      linked_appointment_id: null // بدون رقم موعد حتى الاعتماد
    }; // نهاية كائن النتيجة
    isSubmitted = true; // تم تسليم الاختبار
    examState = "SUBMITTED"; // تحديث الحالة إلى مسلّم
    stopExamProtection(); // إيقاف المؤقت والقيود وتحذير الإغلاق
    el("warningModal").classList.add("hidden"); // إخفاء أي نافذة تحذير
    el("timeoutModal").classList.add("hidden"); // إخفاء نافذة الوقت
    el("submitArea").classList.add("hidden"); // إخفاء منطقة التسليم
    renderQuestions(); // إعادة رسم البطاقات مع التصحيح وإظهار الحل الصحيح
    updateResultBanner(); // عرض بطاقة النتيجة
    if (forceExitFullscreen) exitFullscreenSafe(); // إعادة الشاشة للحجم الطبيعي تلقائياً عند الإغلاق بالوقت
    updateFullscreenButtons(); // تحديث زر العودة للشاشة العادية
    window.scrollTo({ top: 0, behavior: "smooth" }); // الصعود لأعلى الصفحة لمشاهدة النتيجة
    sendResultToSupabase(); // إرسال النتيجة لـ Supabase عبر REST API
  } // نهاية دالة الحساب والإرسال

  function applyStaticText() { // تطبيق نصوص اللغة المختارة على كل عناصر الصفحة
    const tr = t(); // قراءة القاموس
    document.documentElement.lang = lang; // تحديث خاصية اللغة
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr"; // تبديل اتجاه الصفحة
    document.title = tr.pageTitle; // تحديث عنوان التبويب
    el("siteTitle").textContent = tr.siteTitle; // تحديث عنوان الموقع
    el("siteSubtitle").textContent = tr.siteSubtitle; // تحديث الوصف الفرعي
    el("langToggle").textContent = tr.langBtn; // تحديث زر اللغة
    el("startTitle").textContent = tr.startTitle; // تحديث عنوان البدء
    el("startDesc").textContent = tr.startDesc; // تحديث وصف البدء
    el("chipTotal").textContent = tr.chipTotal; // تحديث شارة العدد
    el("chipSigns").textContent = tr.chipSigns; // تحديث شارة الإشارات
    el("chipMech").textContent = tr.chipMech; // تحديث شارة الميكانيك
    el("chipDuration").textContent = tr.chipDuration; // تحديث شارة المدة
    el("chipPass").textContent = tr.chipPass; // تحديث شارة النجاح
    el("nationalNoLabel").textContent = tr.nationalNoLabel; // تحديث تسمية الرقم الوطني
    el("nationalNoInput").placeholder = tr.nationalNoPlaceholder; // تحديث النص التوضيحي بدون مثال
    el("startBtn").textContent = tr.startBtn; // تحديث زر البدء
    el("instructionsTitle").textContent = tr.instructionsTitle; // تحديث عنوان التعليمات
    el("instructionsSubtitle").textContent = tr.instructionsSubtitle; // تحديث وصف التعليمات
    el("applicantLabel").textContent = tr.applicantLabel; // تحديث تسمية المتقدم
    el("answeredLabel").textContent = tr.answeredLabel; // تحديث نص الإجابات
    el("submitHint").textContent = tr.submitHint; // تحديث تلميح التسليم
    el("submitBtn").textContent = tr.submitBtn; // تحديث زر التسليم
    el("retrySendBtn").textContent = tr.retrySendBtn; // تحديث زر إعادة الإرسال
    el("newExamBtn").textContent = tr.newExamBtn; // تحديث زر اختبار جديد
    el("statPassValue").textContent = `${PASS_SCORE} / ${QUESTIONS.length}`; // تحديث علامة النجاح
    el("footerText").textContent = tr.footerText; // تحديث التذييل
    renderInstructions(); // إعادة بناء قائمة التعليمات باللغة الجديدة
    updateFullscreenButtons(); // تحديث أزرار الوضع العادي
    if (!el("warningModal").classList.contains("hidden")) updateWarningModalText(); // تحديث التحذير إن كان ظاهراً
    if (!el("timeoutModal").classList.contains("hidden")) updateTimeoutModalText(); // تحديث نافذة الوقت إن كانت ظاهرة
    if (examState === "LOCKED") updateLockUI(); // تحديث نصوص القفل إن كانت الحالة مقفلة
    if (isSubmitted && lastPayload) { // تحديث النتيجة والمزامنة إذا كان مسلّماً
      updateResultBanner(); // تحديث بطاقة النتيجة
      updateSyncUI(); // تحديث صندوق المزامنة
    } // نهاية شرط التسليم
  } // نهاية دالة النصوص

  function updateProgress() { // تحديث عدّاد الأسئلة المجاب عليها
    const count = Object.keys(answers).length; // حساب عدد المفاتيح داخل answers
    const text = `${count} / ${QUESTIONS.length}`; // تنسيق النص
    el("answeredCount").textContent = text; // تحديث شريط المتقدم
    el("progressBadge").textContent = text; // تحديث الشريط العلوي
  } // نهاية تحديث التقدم

  function renderQuestions() { // بناء بطاقات الأسئلة الـ 100
    const tr = t(); // قراءة النصوص
    const grid = el("questionsGrid"); // جلب الشبكة
    const isInputLocked = isSubmitted || examState === "LOCKED" || examState === "TIMEOUT"; // تحديد هل الاختيارات معطلة؟
    grid.innerHTML = ""; // تفريغ البطاقات قبل إعادة الرسم
    QUESTIONS.forEach((q, idx) => { // المرور على كل سؤال
      const selected = answers[q.id]; // جلب جواب الطالب إن وُجد
      const isCorrect = isSubmitted && selected === q.ans; // هل الجواب صحيح بعد التصحيح؟
      const isWrong = isSubmitted && selected !== q.ans; // هل الجواب خطأ بعد التصحيح؟
      const card = document.createElement("article"); // إنشاء بطاقة السؤال
      card.className = "q-card"; // تعيين الكلاس الأساسي
      card.id = `q-card-${q.id}`; // إعطاء معرّف فريد للبطاقة
      if (isCorrect) card.classList.add("correct"); // تلوين أخضر للصحيح
      if (isWrong) card.classList.add("wrong"); // تلوين أحمر للخطأ
      const header = document.createElement("div"); // إنشاء رأس البطاقة
      header.className = "q-header"; // تعيين الكلاس
      const num = document.createElement("span"); // إنشاء رقم السؤال
      num.className = "q-num"; // كلاس الرقم
      num.textContent = `${tr.qLabel} ${idx + 1}`; // نص الرقم
      const rightGroup = document.createElement("div"); // مجموعة التصنيف والحالة
      rightGroup.style.display = "flex"; // صف أفقي
      rightGroup.style.gap = "6px"; // مسافة بين الشارات
      rightGroup.style.alignItems = "center"; // محاذاة عمودية
      const cat = document.createElement("span"); // شارة القسم
      cat.className = `q-cat ${q.category}`; // لون القسم
      cat.textContent = q.category === "signs" ? tr.catSigns : tr.catMechanics; // اسم القسم
      rightGroup.appendChild(cat); // إضافة التصنيف
      if (isSubmitted) { // إظهار شارة صح/خطأ فقط بعد التسليم
        const stateBadge = document.createElement("span"); // إنشاء شارة النتيجة
        stateBadge.className = `q-state ${isCorrect ? "correct" : "wrong"}`; // لون الشارة
        stateBadge.textContent = isCorrect ? tr.stateCorrect : tr.stateWrong; // نص الشارة
        rightGroup.appendChild(stateBadge); // إضافتها
      } // نهاية شارة النتيجة
      header.appendChild(num); // إضافة الرقم للرأس
      header.appendChild(rightGroup); // إضافة المجموعة للرأس
      card.appendChild(header); // إضافة الرأس للبطاقة
      const visual = document.createElement("div"); // حاوية رسمة السؤال
      visual.className = "q-visual"; // كلاس الحاوية
      visual.innerHTML = q.svg; // إدراج كود SVG المدمج
      card.appendChild(visual); // إضافتها للبطاقة
      const qText = document.createElement("p"); // نص السؤال
      qText.className = "q-text"; // كلاس النص
      qText.textContent = lang === "ar" ? q.ar : q.en; // اختيار اللغة المناسبة
      card.appendChild(qText); // إضافة النص للبطاقة
      const optList = document.createElement("div"); // قائمة الخيارات
      optList.className = "options-list"; // كلاس القائمة
      const opts = lang === "ar" ? q.options_ar : q.options_en; // مصفوفة خيارات اللغة
      opts.forEach((optText, optIdx) => { // المرور على الخيارات الأربعة
        const label = document.createElement("label"); // إنشاء بطاقة الخيار
        label.className = "option-label"; // كلاس الخيار
        if (isInputLocked) label.classList.add("locked"); // تطبيق مظهر القفل إن لزم
        const radio = document.createElement("input"); // إنشاء زر الراديو
        radio.type = "radio"; // تحديد النوع
        radio.name = `q_${q.id}`; // ربط خيارات نفس السؤال
        radio.value = String(optIdx); // قيمة الخيار
        radio.checked = selected === optIdx; // تحديد إذا كان مختاراً
        radio.disabled = isInputLocked; // تعطيل عند القفل أو التسليم
        if (!isSubmitted && selected === optIdx) label.classList.add("selected"); // تلوين المحدد قبل التسليم
        if (isSubmitted) { // تلوين الحلول فقط بعد التسليم
          if (optIdx === q.ans) label.classList.add("is-correct"); // تلوين الإجابة الصحيحة
          else if (selected === optIdx && optIdx !== q.ans) label.classList.add("is-wrong"); // تلوين اختيار الطالب الخطأ
        } // نهاية التلوين
        radio.addEventListener("change", () => { // عند تغيير الإجابة
          if (examState !== "ACTIVE") return; // تجاهل أي تغيير إذا لم يعد الاختبار نشطاً
          answers[q.id] = optIdx; // حفظ الإجابة المختارة
          card.classList.remove("missing"); // إزالة التمييز الأصفر
          optList.querySelectorAll(".option-label").forEach((lbl) => lbl.classList.remove("selected")); // إزالة التحديد عن البقية
          label.classList.add("selected"); // تلوين الخيار الحالي
          updateProgress(); // تحديث عدّاد الأسئلة
          el("submitError").classList.add("hidden"); // إخفاء رسالة الخطأ
        }); // نهاية حدث التغيير
        const textSpan = document.createElement("span"); // نص الخيار
        textSpan.textContent = optText; // تعيين النص
        if (isSubmitted && optIdx === q.ans) { // إضافة وسم الإجابة الصحيحة بعد التسليم فقط
          const tag = document.createElement("span"); // إنشاء الوسم
          tag.className = "correct-tag"; // كلاس الوسم
          tag.textContent = tr.correctTag; // نص الوسم
          textSpan.appendChild(tag); // إضافته بجانب النص
        } // نهاية الوسم
        label.appendChild(radio); // إضافة الراديو
        label.appendChild(textSpan); // إضافة النص
        optList.appendChild(label); // إضافة الخيار للقائمة
      }); // نهاية الخيارات
      card.appendChild(optList); // إضافة القائمة للبطاقة
      grid.appendChild(card); // إضافة البطاقة للشبكة
    }); // نهاية الأسئلة
  } // نهاية دالة بناء الأسئلة

  function updateResultBanner() { // تعبئة وتلوين بطاقة النتيجة
    const tr = t(); // نصوص اللغة
    const p = lastPayload; // النتيجة المحسوبة
    const banner = el("resultBanner"); // عنصر البطاقة
    banner.classList.remove("hidden", "pass", "fail"); // تصفير الحالات
    banner.classList.add(p.passed ? "pass" : "fail"); // تطبيق لون النجاح أو الرسوب
    const badge = el("resultStatusBadge"); // شارة الحالة
    badge.className = `status-badge ${p.passed ? "pass" : "fail"}`; // لون الشارة
    badge.textContent = p.passed ? tr.badgePass : tr.badgeFail; // نص الشارة
    el("resultHeadline").textContent = p.passed ? tr.headPass : tr.headFail; // رسالة النتيجة
    const circle = el("scoreCircle"); // دائرة العلامة
    circle.className = `score-circle ${p.passed ? "pass" : "fail"}`; // لون الدائرة
    el("scoreValue").textContent = String(p.total_score); // رقم العلامة
    el("statCorrectLabel").textContent = tr.statCorrectLabel; // عنوان الصحيح
    el("statSignsLabel").textContent = tr.statSignsLabel; // عنوان الإشارات
    el("statMechLabel").textContent = tr.statMechLabel; // عنوان الميكانيك
    el("statPassLabel").textContent = tr.statPassLabel; // عنوان النجاح
    el("statCorrect").textContent = `${p.correct_count} / ${QUESTIONS.length}`; // عدد الصحيح
    el("statSigns").textContent = `${p.signs_score} / 50`; // علامة الإشارات
    el("statMech").textContent = `${p.mechanics_score} / 50`; // علامة الميكانيك
  } // نهاية بطاقة النتيجة

  function updateSyncUI() { // تحديث حالة صندوق إرسال النتيجة لـ Supabase
    const tr = t(); // نصوص اللغة
    const box = el("syncBox"); // الصندوق
    const msg = el("syncMessage"); // النص
    const retry = el("retrySendBtn"); // زر الإعادة
    box.classList.remove("ok", "err"); // إزالة الألوان السابقة
    retry.classList.add("hidden"); // إخفاء زر الإعادة افتراضياً
    if (syncState === "sending") { // أثناء الإرسال
      msg.textContent = tr.syncSending; // رسالة انتظار
    } else if (syncState === "ok") { // عند النجاح
      box.classList.add("ok"); // تلوين أخضر
      msg.textContent = tr.syncOk; // رسالة نجاح
    } else if (syncState === "config") { // عند نقص الإعدادات
      box.classList.add("err"); // تلوين أحمر
      msg.textContent = tr.syncConfigMissing; // رسالة خطأ الإعدادات
    } else if (syncState === "err") { // عند فشل الشبكة
      box.classList.add("err"); // تلوين أحمر
      msg.textContent = tr.syncFail(syncErrText); // رسالة الخطأ
      retry.classList.remove("hidden"); // إظهار زر إعادة الإرسال
    } // نهاية الحالات
  } // نهاية دالة المزامنة

  function buildSupabaseHeaders(key) { // تجهيز ترويسات طلب Supabase
    const headers = { "Content-Type": "application/json", apikey: key, Prefer: "return=minimal" }; // الترويسات الأساسية
    if (key.startsWith("eyJ")) headers["Authorization"] = `Bearer ${key}`; // دعم مفتاح JWT القديم أيضاً عند الحاجة
    return headers; // إرجاع الترويسات
  } // نهاية الترويسات

  async function sendResultToSupabase() { // إرسال النتيجة بطلب POST إلى REST API
    if (!lastPayload || isSending || syncState === "ok") return; // منع الإرسال المكرر أو الفارغ
    const url = (CFG.SUPABASE_URL || "").trim().replace(/\/+$/, ""); // تنظيف رابط المشروع
    const key = (CFG.SUPABASE_KEY || "").trim(); // تنظيف المفتاح
    const table = (CFG.TABLE_NAME || "online_exam_results").trim(); // اسم الجدول
    if (!url || !key || url.includes("PASTE_") || key.includes("PASTE_")) { // التحقق من وجود الإعدادات
      syncState = "config"; // تعيين حالة الخطأ
      updateSyncUI(); // تحديث الواجهة
      return; // خروج
    } // نهاية الفحص
    isSending = true; // وضع علامة جاري الإرسال
    syncState = "sending"; // تحديث الحالة
    updateSyncUI(); // تحديث الواجهة
    try { // محاولة الإرسال عبر fetch
      const response = await fetch(`${url}/rest/v1/${table}`, { // رابط نقطة نهاية الجدول
        method: "POST", // فعل الإضافة
        headers: buildSupabaseHeaders(key), // الترويسات والمفتاح
        body: JSON.stringify(lastPayload) // تحويل النتيجة لنص JSON
      }); // نهاية الطلب
      if (!response.ok) { // التحقق من نجاح HTTP
        const body = await response.text().catch(() => ""); // قراءة تفاصيل الخطأ
        throw new Error(`HTTP ${response.status}${body ? ": " + body.slice(0, 80) : ""}`); // رمي الخطأ
      } // نهاية فحص الرد
      syncState = "ok"; // تم الإرسال بنجاح
      syncErrText = ""; // مسح نص الخطأ
    } catch (err) { // التقاط أي خطأ شبكة أو خادم
      syncState = "err"; // حالة الفشل
      syncErrText = err && err.message ? err.message : "Network Error"; // رسالة الخطأ
    } finally { // يُنفّذ دائماً بعد الانتهاء
      isSending = false; // رفع قفل الإرسال
      updateSyncUI(); // تحديث الصندوق
    } // نهاية try/catch/finally
  } // نهاية دالة الإرسال

  function resetToStartScreen() { // إعادة كل شيء إلى شاشة البداية لمتقدم جديد
    stopExamProtection(); // إيقاف المؤقت والقيود
    examState = "IDLE"; // إعادة الحالة إلى الانتظار
    lockReason = ""; // مسح سبب القفل
    isSubmitted = false; // إعادة حالة التسليم
    lastPayload = null; // مسح النتيجة القديمة
    syncState = "idle"; // تصفير المزامنة
    syncErrText = ""; // مسح رسالة الخطأ
    violationCount = 0; // تصفير المخالفات
    enteredFullscreenOnce = false; // تصفير علامة ملء الشاشة
    el("nationalNoInput").value = ""; // تفريغ خانة الرقم الوطني
    el("examSection").classList.add("hidden"); // إخفاء شاشة الاختبار
    el("timerBadge").classList.add("hidden"); // إخفاء المؤقت
    el("violationBadge").classList.add("hidden"); // إخفاء المخالفات
    el("progressBadge").classList.add("hidden"); // إخفاء التقدم
    el("warningModal").classList.add("hidden"); // إخفاء التحذير
    el("timeoutModal").classList.add("hidden"); // إخفاء الوقت
    el("lockModal").classList.add("hidden"); // إخفاء القفل
    el("lockedBanner").classList.add("hidden"); // إخفاء شريط القفل
    el("submitBtn").disabled = false; // إعادة تفعيل زر التسليم
    el("startSection").classList.remove("hidden"); // إظهار شاشة البداية
    exitFullscreenSafe(); // العودة للوضع العادي
    updateFullscreenButtons(); // تحديث أزرار الوضع العادي
    window.scrollTo({ top: 0, behavior: "smooth" }); // العودة لأعلى الصفحة
  } // نهاية إعادة التهيئة

  el("langToggle").addEventListener("click", () => { // عند الضغط على زر تبديل اللغة
    lang = lang === "ar" ? "en" : "ar"; // التبديل بين العربية والإنكليزية
    applyStaticText(); // تحديث جميع النصوص الثابتة والـ Placeholder
    if (!el("examSection").classList.contains("hidden")) renderQuestions(); // إعادة ترجمة الأسئلة إذا كانت ظاهرة
  }); // نهاية تبديل اللغة

  el("startForm").addEventListener("submit", (e) => { // عند الضغط على زر بدء الاختبار
    e.preventDefault(); // منع إعادة تحميل الصفحة الافتراضية
    const val = el("nationalNoInput").value.trim(); // قراءة الرقم الوطني بدون مسافات
    if (!val) { // التحقق أنه غير فارغ
      el("startError").textContent = t().errNationalEmpty; // عرض خطأ
      el("startError").classList.remove("hidden"); // إظهار الخطأ
      return; // عدم البدء
    } // نهاية التحقق
    el("startError").classList.add("hidden"); // إخفاء الخطأ
    nationalNo = val; // حفظ الرقم الوطني
    answers = {}; // تصفير الإجابات
    isSubmitted = false; // ليس مسلماً بعد
    lastPayload = null; // تصفير النتيجة
    syncState = "idle"; // تصفير المزامنة
    syncErrText = ""; // تصفير الأخطاء
    violationCount = 0; // تصفير عدّاد المخالفات
    lastViolationAt = Date.now(); // تهدئة ابتدائية لمنع مخالفة كاذبة عند دخول ملء الشاشة
    enteredFullscreenOnce = false; // تصفير مراقبة الخروج
    lockReason = ""; // مسح سبب القفل
    examState = "ACTIVE"; // تفعيل حالة الاختبار
    document.body.classList.add("exam-protected"); // تفعيل منع تحديد النصوص أثناء الاختبار
    el("applicantValue").textContent = nationalNo; // عرض الرقم الوطني
    el("startSection").classList.add("hidden"); // إخفاء شاشة البداية
    el("examSection").classList.remove("hidden"); // إظهار شاشة الاختبار
    el("timerBadge").classList.remove("hidden"); // إظهار المؤقت
    el("violationBadge").classList.remove("hidden"); // إظهار عدّاد المخالفات
    el("progressBadge").classList.remove("hidden"); // إظهار عدّاد الإجابات
    el("resultBanner").classList.add("hidden"); // إخفاء النتيجة القديمة
    el("lockedBanner").classList.add("hidden"); // إخفاء شريط القفل القديم
    el("submitArea").classList.remove("hidden"); // إظهار منطقة التسليم
    el("submitBtn").disabled = false; // تفعيل زر التسليم
    el("submitError").classList.add("hidden"); // إخفاء أي خطأ سابق
    updateViolationUI(); // عرض 0 / 3
    updateProgress(); // عرض 0 / 100
    renderQuestions(); // رسم الـ 100 سؤال
    requestFullscreenSafe(); // الدخول تلقائياً لوضع ملء الشاشة
    startTimer(); // تشغيل مؤقت الـ 30 دقيقة
    updateFullscreenButtons(); // تحديث أزرار الشاشة العادية
    window.scrollTo({ top: 0, behavior: "smooth" }); // الصعود لأعلى الأسئلة
  }); // نهاية بدء الاختبار

  el("submitBtn").addEventListener("click", () => { // عند الضغط على تسليم الاختبار
    if (examState !== "ACTIVE" || isSubmitted) return; // تجاهل إن كان مقفلاً أو مسلّماً
    const missing = QUESTIONS.filter((q) => answers[q.id] === undefined); // البحث عن الأسئلة غير المحلولة
    if (missing.length > 0) { // إذا بقي سؤال واحد أو أكثر فارغاً
      missing.forEach((q) => { // تمييز كل سؤال ناقص
        const card = el(`q-card-${q.id}`); // جلب بطاقته
        if (card) card.classList.add("missing"); // إضافة الإطار البرتقالي
      }); // نهاية التمييز
      el("submitError").textContent = t().errUnanswered(missing.length); // رسالة عدد الأسئلة المتبقية
      el("submitError").classList.remove("hidden"); // إظهار الرسالة
      const firstCard = el(`q-card-${missing[0].id}`); // أول سؤال ناقص
      if (firstCard) firstCard.scrollIntoView({ behavior: "smooth", block: "center" }); // التمرير إليه
      return; // منع التسليم حتى يكمل الكل
    } // نهاية فحص النقص
    calculateAndSubmitPayload(false); // حساب وإرسال النتيجة مع إبقاء زر الرجوع للشاشة العادية للتجربة الحية
  }); // نهاية حدث التسليم

  el("resumeExamBtn").addEventListener("click", () => { // عند الضغط على العودة للاختبار من نافذة التحذير
    el("warningModal").classList.add("hidden"); // إخفاء نافذة التحذير
    lastViolationAt = Date.now(); // منح تهدئة جديدة أثناء إعادة تفعيل ملء الشاشة
    requestFullscreenSafe(); // إعادة المتصفح لوضع ملء الشاشة
  }); // نهاية الاستكمال

  el("timeoutLockOnlyBtn").addEventListener("click", () => { // الزر الأول عند انتهاء الوقت: قفل بدون إرسال
    lockExam("timeout"); // قفل الاختبار وإرجاع الشاشة للوضع الطبيعي دون إرسال أي شيء
  }); // نهاية زر القفل بدون إرسال

  el("timeoutSubmitBtn").addEventListener("click", () => { // الزر الثاني عند انتهاء الوقت: إرسال وإغلاق
    calculateAndSubmitPayload(true); // حساب الإجابات الحالية وإرسالها وإرجاع الشاشة للوضع الطبيعي
  }); // نهاية زر الإرسال والإغلاق

  el("lockModalCloseBtn").addEventListener("click", () => { // زر عرض الصفحة المقفلة من نافذة القفل
    el("lockModal").classList.add("hidden"); // إخفاء النافذة فقط مع بقاء الشريط والأسئلة مقفلة
  }); // نهاية زر عرض الصفحة

  ["exitFullscreenTopBtn", "resultExitFsBtn", "lockedExitFsBtn", "lockModalExitFsBtn"].forEach((id) => { // ربط كل أزرار الرجوع للوضع العادي
    el(id).addEventListener("click", () => { // عند النقر على أي منها
      exitFullscreenSafe(); // الخروج من وضع ملء الشاشة
      setTimeout(updateFullscreenButtons, 150); // تحديث حالة الزر بعد لحظة
    }); // نهاية حدث النقر
  }); // نهاية ربط الأزرار

  el("retrySendBtn").addEventListener("click", sendResultToSupabase); // إعادة إرسال النتيجة عند فشل الشبكة
  el("newExamBtn").addEventListener("click", resetToStartScreen); // زر اختبار جديد بعد النتيجة
  el("lockedNewExamBtn").addEventListener("click", resetToStartScreen); // زر اختبار جديد من شريط القفل
  el("lockModalNewBtn").addEventListener("click", resetToStartScreen); // زر اختبار جديد من نافذة القفل

  document.addEventListener("visibilitychange", () => { // مراقبة تبديل التبويب أو تصغير المتصفح
    if (document.hidden) registerViolation("warnReasonTab"); // تسجيل مخالفة عند إخفاء الصفحة
  }); // نهاية مراقبة التبويب

  window.addEventListener("blur", () => { // مراقبة مغادرة نافذة المتصفح مثل Alt+Tab
    registerViolation("warnReasonBlur"); // تسجيل مخالفة عند فقدان التركيز
  }); // نهاية مراقبة التركيز

  function onFullscreenChange() { // مراقبة تغيّر وضع ملء الشاشة
    const inFs = isInFullscreen(); // قراءة الحالة الجديدة
    if (inFs) enteredFullscreenOnce = true; // تسجيل أن المتصفح دخل ملء الشاشة فعلاً
    updateFullscreenButtons(); // تحديث أزرار الوضع العادي
    if (!inFs && enteredFullscreenOnce && examState === "ACTIVE") { // إذا خرج الطالب من ملء الشاشة أثناء الاختبار
      registerViolation("warnReasonFs"); // تسجيل مخالفة خروج من ملء الشاشة
    } // نهاية فحص الخروج
  } // نهاية دالة ملء الشاشة

  document.addEventListener("fullscreenchange", onFullscreenChange); // ربط حدث ملء الشاشة القياسي
  document.addEventListener("webkitfullscreenchange", onFullscreenChange); // ربط الحدث لمتصفحات WebKit

  window.addEventListener("beforeunload", (e) => { // تنبيه المتصفح عند محاولة الإغلاق أو التحديث
    if (examState !== "ACTIVE") return; // لا يظهر التنبيه إلا أثناء الاختبار النشط فقط
    e.preventDefault(); // تفعيل تنبيه الإغلاق
    e.returnValue = t().beforeUnloadMsg; // نص احتياطي للمتصفحات القديمة
    return t().beforeUnloadMsg; // إرجاع الرسالة
  }); // نهاية تحذير الإغلاق

  document.addEventListener("contextmenu", (e) => { // منع قائمة الكليك يمين
    if (ENABLE_BLOCK_SHORTCUTS && examState === "ACTIVE") e.preventDefault(); // تعطيل القائمة أثناء الاختبار فقط
  }); // نهاية منع الكليك يمين

  ["copy", "cut", "paste"].forEach((evt) => { // منع النسخ والقص واللصق
    document.addEventListener(evt, (e) => { // ربط كل حدث منها
      if (ENABLE_BLOCK_SHORTCUTS && examState === "ACTIVE") e.preventDefault(); // التعطيل أثناء الاختبار فقط
    }); // نهاية المستمع
  }); // نهاية الحلقة

  document.addEventListener("keydown", (e) => { // منع اختصارات التفتيش والنسخ والتحديث
    if (!ENABLE_BLOCK_SHORTCUTS || examState !== "ACTIVE") return; // لا يمنع شيئاً خارج الاختبار
    const key = (e.key || "").toLowerCase(); // تحويل الحرف لصغير لثبات المقارنة
    const ctrlOrMeta = e.ctrlKey || e.metaKey; // دعم Ctrl في Windows وCmd في Mac
    const isBlockedDev = key === "f12" || (ctrlOrMeta && e.shiftKey && ["i", "j", "c"].includes(key)); // اختصارات أدوات المطور
    const isBlockedAction = ctrlOrMeta && ["u", "c", "v", "x", "s", "p", "a", "r"].includes(key); // اختصارات النسخ والمصدر والحفظ والطباعة والتحديث
    if (isBlockedDev || isBlockedAction || key === "f5") e.preventDefault(); // منع تنفيذ الاختصار
  }); // نهاية منع الاختصارات

  applyStaticText(); // تهيئة النصوص والتعليمات لأول مرة عند فتح الصفحة
})(); // نهاية وتشغيل الدالة الفورية