(function () {
  const CFG = window.APP_CONFIG || {};
  const QUESTIONS = window.EXAM_QUESTIONS || [];
  const PASS_SCORE = Number(CFG.PASS_SCORE || 60);

  const I18N = {
    ar: {
      pageTitle: "IIDVLMS — بوابة الاختبار النظري",
      siteTitle: "بوابة الاختبار النظري للقيادة",
      siteSubtitle: "100 سؤال (50 إشارات ومرور + 50 ميكانيك) — النجاح من 60/100",
      langBtn: "EN",
      startTitle: "ابدأ الاختبار النظري",
      startDesc: "أدخل رقمك الوطني فقط لبدء الاختبار. كل سؤال عليه علامة واحدة (المجموع من 100)، وتحتاج على الأقل 60 إجابة صحيحة (60/100) للنجاح.",
      chipTotal: "100 سؤال",
      chipSigns: "50 إشارات ومرور",
      chipMech: "50 ميكانيك",
      chipPass: "النجاح: 60 / 100",
      nationalNoLabel: "الرقم الوطني",
      nationalNoPlaceholder: "أدخل رقمك الوطني",
      startBtn: "بدء الاختبار",
      errNationalEmpty: "يُرجى إدخال الرقم الوطني أولاً.",
      applicantLabel: "الرقم الوطني:",
      answeredLabel: "تمت الإجابة على:",
      catSigns: "إشارات ومرور",
      catMechanics: "ميكانيك",
      qLabel: "سؤال",
      stateCorrect: "صحيح ✓ (+1)",
      stateWrong: "خطأ ✗ (0)",
      correctTag: "✓ الإجابة الصحيحة",
      submitHint: "تأكد من الإجابة على جميع الأسئلة الـ 100 ثم اضغط تسليم الاختبار.",
      submitBtn: "تسليم الاختبار وإرسال النتيجة",
      errUnanswered: (n) => `بقي ${n} سؤالاً بدون إجابة — تم تحديدها باللون الأصفر.`,
      badgePass: "ناجح — PASS",
      badgeFail: "راسب — FAIL",
      headPass: "مبارك! لقد اجتزت الاختبار النظري بنجاح.",
      headFail: "للأسف لم تصل إلى علامة النجاح (60/100). يمكنك مراجعة أخطائك بالأسفل.",
      statCorrectLabel: "الإجابات الصحيحة",
      statSignsLabel: "قسم الإشارات",
      statMechLabel: "قسم الميكانيك",
      statPassLabel: "علامة النجاح",
      syncSending: "جاري إرسال النتيجة إلى دائرة الترخيص...",
      syncOk: "تم إرسال نتيجتك بنجاح إلى دائرة الترخيص — يُرجى مراجعة الموظف لاعتمادها.",
      syncConfigMissing: "لم يتم ضبط رابط أو مفتاح Supabase في ملف config.js بعد.",
      syncFail: (msg) => `تعذّر إرسال النتيجة حالياً (${msg}). اضغط إعادة الإرسال عند عودة الإنترنت.`,
      retrySendBtn: "إعادة إرسال النتيجة",
      newExamBtn: "اختبار جديد لمتقدم آخر",
      footerText: "IIDVLMS — النظام الذكي المتكامل لإدارة رخص القيادة والمركبات"
    },
    en: {
      pageTitle: "IIDVLMS — Theory Exam Portal",
      siteTitle: "Driving Theory Exam Portal",
      siteSubtitle: "100 Questions (50 Traffic Signs + 50 Mechanics) — Pass: 60/100",
      langBtn: "عربي",
      startTitle: "Start the Theory Exam",
      startDesc: "Enter your National Number only to begin. Each question is worth 1 point (total 100). At least 60 correct answers (60/100) are required to pass.",
      chipTotal: "100 Questions",
      chipSigns: "50 Signs & Traffic",
      chipMech: "50 Mechanics",
      chipPass: "Pass Mark: 60 / 100",
      nationalNoLabel: "National Number",
      nationalNoPlaceholder: "e.g. 0230411416",
      startBtn: "Start Exam",
      errNationalEmpty: "Please enter your National Number first.",
      applicantLabel: "National No.:",
      answeredLabel: "Answered:",
      catSigns: "Signs & Traffic",
      catMechanics: "Mechanics",
      qLabel: "Q",
      stateCorrect: "Correct ✓ (+1)",
      stateWrong: "Wrong ✗ (0)",
      correctTag: "✓ Correct Answer",
      submitHint: "Make sure all 100 questions are answered before submitting.",
      submitBtn: "Submit Exam & Send Result",
      errUnanswered: (n) => `${n} question(s) are unanswered — highlighted in amber.`,
      badgePass: "PASS",
      badgeFail: "FAIL",
      headPass: "Congratulations! You passed the theory exam.",
      headFail: "You did not reach the passing score (60/100). Review your mistakes below.",
      statCorrectLabel: "Correct Answers",
      statSignsLabel: "Signs Section",
      statMechLabel: "Mechanics Section",
      statPassLabel: "Passing Score",
      syncSending: "Sending your result to the licensing office...",
      syncOk: "Your result has been sent successfully — please see the officer for confirmation.",
      syncConfigMissing: "Supabase URL or public key is not configured in config.js yet.",
      syncFail: (msg) => `Could not send result right now (${msg}). Click Retry once online.`,
      retrySendBtn: "Retry Send",
      newExamBtn: "New Exam for Another Applicant",
      footerText: "IIDVLMS — Intelligent Integrated Driving & Vehicle License Management System"
    }
  };

  let lang = "ar";
  let nationalNo = "";
  let answers = {}; // { questionId: selectedOptionIndex }
  let isSubmitted = false;
  let lastPayload = null;
  let isSending = false;
  let syncState = "idle"; // idle | sending | ok | err | config
  let syncErrText = "";

  const el = (id) => document.getElementById(id);

  function t() {
    return I18N[lang];
  }

  function applyStaticText() {
    const tr = t();
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = tr.pageTitle;

    el("siteTitle").textContent = tr.siteTitle;
    el("siteSubtitle").textContent = tr.siteSubtitle;
    el("langToggle").textContent = tr.langBtn;
    el("startTitle").textContent = tr.startTitle;
    el("startDesc").textContent = tr.startDesc;
    el("chipTotal").textContent = tr.chipTotal;
    el("chipSigns").textContent = tr.chipSigns;
    el("chipMech").textContent = tr.chipMech;
    el("chipPass").textContent = tr.chipPass;
    el("nationalNoLabel").textContent = tr.nationalNoLabel;
    el("nationalNoInput").placeholder = tr.nationalNoPlaceholder;
    el("startBtn").textContent = tr.startBtn;
    el("applicantLabel").textContent = tr.applicantLabel;
    el("answeredLabel").textContent = tr.answeredLabel;
    el("submitHint").textContent = tr.submitHint;
    el("submitBtn").textContent = tr.submitBtn;
    el("retrySendBtn").textContent = tr.retrySendBtn;
    el("newExamBtn").textContent = tr.newExamBtn;
    el("footerText").textContent = tr.footerText;

    if (isSubmitted && lastPayload) {
      updateResultBanner();
      updateSyncUI();
    }
  }

  function updateProgress() {
    const count = Object.keys(answers).length;
    const text = `${count} / ${QUESTIONS.length}`;
    el("answeredCount").textContent = text;
    el("progressBadge").textContent = text;
  }

  function renderQuestions() {
    const tr = t();
    const grid = el("questionsGrid");
    grid.innerHTML = "";

    QUESTIONS.forEach((q, idx) => {
      const selected = answers[q.id];
      const isCorrect = isSubmitted && selected === q.ans;
      const isWrong = isSubmitted && selected !== q.ans;

      const card = document.createElement("article");
      card.className = "q-card";
      card.id = `q-card-${q.id}`;
      if (isCorrect) card.classList.add("correct");
      if (isWrong) card.classList.add("wrong");

      // Header
      const header = document.createElement("div");
      header.className = "q-header";

      const num = document.createElement("span");
      num.className = "q-num";
      num.textContent = `${tr.qLabel} ${idx + 1}`;

      const rightGroup = document.createElement("div");
      rightGroup.style.display = "flex";
      rightGroup.style.gap = "6px";
      rightGroup.style.alignItems = "center";

      const cat = document.createElement("span");
      cat.className = `q-cat ${q.category}`;
      cat.textContent = q.category === "signs" ? tr.catSigns : tr.catMechanics;
      rightGroup.appendChild(cat);

      if (isSubmitted) {
        const stateBadge = document.createElement("span");
        stateBadge.className = `q-state ${isCorrect ? "correct" : "wrong"}`;
        stateBadge.textContent = isCorrect ? tr.stateCorrect : tr.stateWrong;
        rightGroup.appendChild(stateBadge);
      }

      header.appendChild(num);
      header.appendChild(rightGroup);
      card.appendChild(header);

      // SVG Visual (static developer-controlled markup)
      const visual = document.createElement("div");
      visual.className = "q-visual";
      visual.innerHTML = q.svg;
      card.appendChild(visual);

      // Question text
      const qText = document.createElement("p");
      qText.className = "q-text";
      qText.textContent = lang === "ar" ? q.ar : q.en;
      card.appendChild(qText);

      // Options
      const optList = document.createElement("div");
      optList.className = "options-list";
      const opts = lang === "ar" ? q.options_ar : q.options_en;

      opts.forEach((optText, optIdx) => {
        const label = document.createElement("label");
        label.className = "option-label";
        if (isSubmitted) label.classList.add("locked");

        const radio = document.createElement("input");
        radio.type = "radio";
        radio.name = `q_${q.id}`;
        radio.value = String(optIdx);
        radio.checked = selected === optIdx;
        radio.disabled = isSubmitted;

        if (!isSubmitted && selected === optIdx) {
          label.classList.add("selected");
        }
        if (isSubmitted) {
          if (optIdx === q.ans) {
            label.classList.add("is-correct");
          } else if (selected === optIdx && optIdx !== q.ans) {
            label.classList.add("is-wrong");
          }
        }

        radio.addEventListener("change", () => {
          if (isSubmitted) return;
          answers[q.id] = optIdx;
          card.classList.remove("missing");
          optList.querySelectorAll(".option-label").forEach((lbl) => lbl.classList.remove("selected"));
          label.classList.add("selected");
          updateProgress();
          el("submitError").classList.add("hidden");
        });

        const textSpan = document.createElement("span");
        textSpan.textContent = optText;

        if (isSubmitted && optIdx === q.ans) {
          const tag = document.createElement("span");
          tag.className = "correct-tag";
          tag.textContent = tr.correctTag;
          textSpan.appendChild(tag);
        }

        label.appendChild(radio);
        label.appendChild(textSpan);
        optList.appendChild(label);
      });

      card.appendChild(optList);
      grid.appendChild(card);
    });
  }

  function updateResultBanner() {
    const tr = t();
    const p = lastPayload;
    const banner = el("resultBanner");
    banner.classList.remove("hidden", "pass", "fail");
    banner.classList.add(p.passed ? "pass" : "fail");

    const badge = el("resultStatusBadge");
    badge.className = `status-badge ${p.passed ? "pass" : "fail"}`;
    badge.textContent = p.passed ? tr.badgePass : tr.badgeFail;

    el("resultHeadline").textContent = p.passed ? tr.headPass : tr.headFail;

    const circle = el("scoreCircle");
    circle.className = `score-circle ${p.passed ? "pass" : "fail"}`;
    el("scoreValue").textContent = String(p.total_score);

    el("statCorrectLabel").textContent = tr.statCorrectLabel;
    el("statSignsLabel").textContent = tr.statSignsLabel;
    el("statMechLabel").textContent = tr.statMechLabel;
    el("statPassLabel").textContent = tr.statPassLabel;

    el("statCorrect").textContent = `${p.correct_count} / ${QUESTIONS.length}`;
    el("statSigns").textContent = `${p.signs_score} / 50`;
    el("statMech").textContent = `${p.mechanics_score} / 50`;
  }

  function updateSyncUI() {
    const tr = t();
    const box = el("syncBox");
    const msg = el("syncMessage");
    const retry = el("retrySendBtn");

    box.classList.remove("ok", "err");
    retry.classList.add("hidden");

    if (syncState === "sending") {
      msg.textContent = tr.syncSending;
    } else if (syncState === "ok") {
      box.classList.add("ok");
      msg.textContent = tr.syncOk;
    } else if (syncState === "config") {
      box.classList.add("err");
      msg.textContent = tr.syncConfigMissing;
    } else if (syncState === "err") {
      box.classList.add("err");
      msg.textContent = tr.syncFail(syncErrText);
      retry.classList.remove("hidden");
    }
  }

  function buildSupabaseHeaders(key) {
    const headers = {
      "Content-Type": "application/json",
      apikey: key,
      Prefer: "return=minimal"
    };
    // يدعم مفتاح anon القديم (JWT يبدأ بـ eyJ) ومفتاح Publishable الجديد (sb_publishable_)
    if (key.startsWith("eyJ")) {
      headers["Authorization"] = `Bearer ${key}`;
    }
    return headers;
  }

  async function sendResultToSupabase() {
    if (!lastPayload || isSending || syncState === "ok") return;

    const url = (CFG.SUPABASE_URL || "").trim().replace(/\/+$/, "");
    const key = (CFG.SUPABASE_KEY || "").trim();
    const table = (CFG.TABLE_NAME || "online_exam_results").trim();

    if (!url || !key || url.includes("PASTE_") || key.includes("PASTE_")) {
      syncState = "config";
      updateSyncUI();
      return;
    }

    isSending = true;
    syncState = "sending";
    updateSyncUI();

    try {
      const response = await fetch(`${url}/rest/v1/${table}`, {
        method: "POST",
        headers: buildSupabaseHeaders(key),
        body: JSON.stringify(lastPayload)
      });

      if (!response.ok) {
        const body = await response.text().catch(() => "");
        throw new Error(`HTTP ${response.status}${body ? ": " + body.slice(0, 80) : ""}`);
      }

      syncState = "ok";
      syncErrText = "";
    } catch (err) {
      syncState = "err";
      syncErrText = err && err.message ? err.message : "Network Error";
    } finally {
      isSending = false;
      updateSyncUI();
    }
  }

  // Events
  el("langToggle").addEventListener("click", () => {
    lang = lang === "ar" ? "en" : "ar";
    applyStaticText();
    if (!el("examSection").classList.contains("hidden")) {
      renderQuestions();
    }
  });

  el("startForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const val = el("nationalNoInput").value.trim();
    if (!val) {
      el("startError").textContent = t().errNationalEmpty;
      el("startError").classList.remove("hidden");
      return;
    }

    el("startError").classList.add("hidden");
    nationalNo = val;
    answers = {};
    isSubmitted = false;
    lastPayload = null;
    syncState = "idle";
    syncErrText = "";

    el("applicantValue").textContent = nationalNo;
    el("startSection").classList.add("hidden");
    el("examSection").classList.remove("hidden");
    el("progressBadge").classList.remove("hidden");
    el("resultBanner").classList.add("hidden");
    el("submitArea").classList.remove("hidden");
    el("submitError").classList.add("hidden");

    updateProgress();
    renderQuestions();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  el("submitBtn").addEventListener("click", () => {
    if (isSubmitted) return;

    const missing = QUESTIONS.filter((q) => answers[q.id] === undefined);
    if (missing.length > 0) {
      missing.forEach((q) => {
        const card = el(`q-card-${q.id}`);
        if (card) card.classList.add("missing");
      });
      el("submitError").textContent = t().errUnanswered(missing.length);
      el("submitError").classList.remove("hidden");
      const firstCard = el(`q-card-${missing[0].id}`);
      if (firstCard) {
        firstCard.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      return;
    }

    let signsCorrect = 0;
    let mechanicsCorrect = 0;

    QUESTIONS.forEach((q) => {
      if (answers[q.id] === q.ans) {
        if (q.category === "signs") signsCorrect++;
        else mechanicsCorrect++;
      }
    });

    const totalCorrect = signsCorrect + mechanicsCorrect;
    const totalScore = totalCorrect;

    lastPayload = {
      national_no: nationalNo,
      signs_score: signsCorrect,
      mechanics_score: mechanicsCorrect,
      correct_count: totalCorrect,
      total_score: totalScore,
      passed: totalScore >= PASS_SCORE,
      is_consumed: false,
      linked_appointment_id: null
    };

    isSubmitted = true;
    el("submitArea").classList.add("hidden");
    renderQuestions();
    updateResultBanner();
    window.scrollTo({ top: 0, behavior: "smooth" });

    sendResultToSupabase();
  });

  el("retrySendBtn").addEventListener("click", sendResultToSupabase);

  el("newExamBtn").addEventListener("click", () => {
    el("nationalNoInput").value = "";
    el("examSection").classList.add("hidden");
    el("progressBadge").classList.add("hidden");
    el("startSection").classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  applyStaticText();
})();