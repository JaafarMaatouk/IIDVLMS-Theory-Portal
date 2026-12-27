(function () {
  const wrap = (inner) =>
    `<svg viewBox="0 0 100 100" role="img" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
  const tri = (inner) =>
    wrap(`<polygon points="50,8 93,86 7,86" fill="#fff" stroke="#dc2626" stroke-width="8" stroke-linejoin="round"/>${inner}`);
  const ban = (inner, slash = true) =>
    wrap(`<circle cx="50" cy="50" r="40" fill="#fff" stroke="#dc2626" stroke-width="9"/>${inner}${slash ? `<line x1="23" y1="23" x2="77" y2="77" stroke="#dc2626" stroke-width="8" stroke-linecap="round"/>` : ""}`);
  const mand = (inner) =>
    wrap(`<circle cx="50" cy="50" r="41" fill="#1d4ed8" stroke="#1e3a8a" stroke-width="2"/>${inner}`);
  const sqBlue = (inner) =>
    wrap(`<rect x="10" y="10" width="80" height="80" rx="12" fill="#1d4ed8"/>${inner}`);
  const dash = (bg, inner) =>
    wrap(`<rect x="8" y="8" width="84" height="84" rx="16" fill="${bg}"/>${inner}`);
  const mech = (inner) =>
    wrap(`<rect x="8" y="8" width="84" height="84" rx="16" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2"/>${inner}`);

  window.EXAM_QUESTIONS = [
    // ================== 1-50: إشارات ومرور عام ==================
    {
      id: 1, category: "signs",
      svg: wrap(`<polygon points="32,8 68,8 92,32 92,68 68,92 32,92 8,68 8,32" fill="#dc2626" stroke="#fff" stroke-width="4"/><text x="50" y="59" text-anchor="middle" fill="#fff" font-size="24" font-weight="900" font-family="Arial">STOP</text>`),
      ar: "ماذا تعني هذه الإشارة الثمانية الحمراء؟",
      en: "What does this red octagonal sign require?",
      options_ar: ["التوقف الكامل قبل الخط ثم العبور عند خلو الطريق", "تخفيف السرعة فقط دون توقف", "زيادة السرعة لعبور التقاطع", "الأفضلية لك دائماً"],
      options_en: ["Come to a complete stop before the line", "Slow down only without stopping", "Speed up to clear the junction", "You always have right of way"],
      ans: 0
    },
    {
      id: 2, category: "signs",
      svg: wrap(`<polygon points="7,15 93,15 50,89" fill="#fff" stroke="#dc2626" stroke-width="9" stroke-linejoin="round"/>`),
      ar: "ماذا تعني إشارة المثلث المقلوب؟",
      en: "What does this inverted triangle sign mean?",
      options_ar: ["طريق رئيسي لك الأفضلية", "تخفيف السرعة وإعطاء الأفضلية للمركبات على الطريق الآخر", "ممنوع الدخول", "طريق مغلق"],
      options_en: ["Priority road ahead", "Slow down and give way to crossing traffic", "No entry", "Road closed"],
      ans: 1
    },
    {
      id: 3, category: "signs",
      svg: ban(`<text x="50" y="61" text-anchor="middle" fill="#0f172a" font-size="34" font-weight="900" font-family="Arial">60</text>`, false),
      ar: "ما مدلول هذه الشاخصة؟",
      en: "What does this sign indicate?",
      options_ar: ["السرعة الدنيا 60 كم/س", "المسافة المتبقية 60 كم", "السرعة القصوى المسموح بها 60 كم/س", "مسموح فقط لـ 60 مركبة"],
      options_en: ["Minimum speed 60 km/h", "60 km remaining", "Maximum speed limit 60 km/h", "60 vehicles allowed"],
      ans: 2
    },
    {
      id: 4, category: "signs",
      svg: wrap(`<circle cx="50" cy="50" r="42" fill="#dc2626"/><rect x="20" y="42" width="60" height="16" rx="3" fill="#fff"/>`),
      ar: "على ماذا تدل هذه الإشارة؟",
      en: "What does this sign mean?",
      options_ar: ["ممنوع دخول جميع المركبات من هذا الاتجاه", "طريق باتجاهين", "نهاية الطريق السريع", "موقف سيارات مجاني"],
      options_en: ["No entry for all vehicles in this direction", "Two-way road", "End of highway", "Free parking"],
      ans: 0
    },
    {
      id: 5, category: "signs",
      svg: ban(`<path d="M58 72 V44 Q58 34 48 34 H31" fill="none" stroke="#0f172a" stroke-width="7" stroke-linecap="round"/><polygon points="33,24 19,34 33,44" fill="#0f172a"/>`),
      ar: "ما الذي تمنعه هذه الإشارة؟",
      en: "What is prohibited by this sign?",
      options_ar: ["التجاوز من اليمين", "الانعطاف نحو اليمين", "الدوران للخلف فقط", "الانعطاف نحو اليسار"],
      options_en: ["Overtaking on the right", "Turning right", "U-turn only", "Turning left"],
      ans: 3
    },
    {
      id: 6, category: "signs",
      svg: ban(`<rect x="22" y="42" width="22" height="16" rx="4" fill="#dc2626"/><rect x="56" y="42" width="22" height="16" rx="4" fill="#0f172a"/><circle cx="27" cy="59" r="3" fill="#0f172a"/><circle cx="39" cy="59" r="3" fill="#0f172a"/><circle cx="61" cy="59" r="3" fill="#0f172a"/><circle cx="73" cy="59" r="3" fill="#0f172a"/>`, false),
      ar: "ماذا تشير هذه الشاخصة؟",
      en: "What does this road sign indicate?",
      options_ar: ["طريق بمسارين", "ممنوع التجاوز", "ممنوع دخول السيارات", "موقف مزدوج"],
      options_en: ["Two-lane road", "No overtaking", "No cars allowed", "Double parking"],
      ans: 1
    },
    {
      id: 7, category: "signs",
      svg: wrap(`<circle cx="50" cy="50" r="40" fill="#1d4ed8" stroke="#dc2626" stroke-width="9"/><line x1="23" y1="23" x2="77" y2="77" stroke="#dc2626" stroke-width="8"/><line x1="77" y1="23" x2="23" y2="77" stroke="#dc2626" stroke-width="8"/>`),
      ar: "ما الفرق الأساسي في هذه الإشارة؟",
      en: "What does this sign forbid?",
      options_ar: ["ممنوع التجاوز ليلاً", "ممنوع دخول الحافلات", "ممنوع الوقوف والتوقف تماماً", "مسموح الوقوف 5 دقائق"],
      options_en: ["No overtaking at night", "No buses allowed", "No stopping and no parking at all", "5-minute waiting allowed"],
      ans: 2
    },
    {
      id: 8, category: "signs",
      svg: wrap(`<circle cx="50" cy="50" r="40" fill="#1d4ed8" stroke="#dc2626" stroke-width="9"/><line x1="23" y1="23" x2="77" y2="77" stroke="#dc2626" stroke-width="8"/>`),
      ar: "ماذا تعني الدائرة الزرقاء بخط أحمر مائل واحد؟",
      en: "What does a blue circle with a single red diagonal slash mean?",
      options_ar: ["ممنوع الانتظار/الركن (يُسمح بالتوقف السريع للصعود والنزول)", "ممنوع الدخول", "ممنوع الدوران للخلف", "مسموح الركن دائماً"],
      options_en: ["No parking (brief stop to pick up/drop off allowed)", "No entry", "No U-turn", "Parking always allowed"],
      ans: 0
    },
    {
      id: 9, category: "signs",
      svg: ban(`<path d="M27 53 H42 L61 40 V64 L42 53" fill="#0f172a"/><rect x="65" y="45" width="7" height="14" rx="2" fill="#0f172a"/>`),
      ar: "على ماذا تدل هذه الإشارة قرب المستشفيات؟",
      en: "What does this sign near hospitals prohibit?",
      options_ar: ["تشغيل الأضواء", "استخدام المنبه الصوتي (الزامور)", "السرعة البطيئة", "إغلاق النوافذ"],
      options_en: ["Using headlights", "Using the horn", "Driving slowly", "Closing windows"],
      ans: 1
    },
    {
      id: 10, category: "signs",
      svg: mand(`<path d="M22 50 H66" stroke="#fff" stroke-width="9" stroke-linecap="round"/><polygon points="59,31 82,50 59,69" fill="#fff"/>`),
      ar: "ماذا تعني الدائرة الزرقاء ذات السهم لليمين؟",
      en: "What does this blue sign with a right arrow mean?",
      options_ar: ["ممنوع الاتجاه يميناً", "منعطف خطير لليمين", "اتجاه إلزامي نحو اليمين", "موقف على اليمين"],
      options_en: ["No right turn", "Sharp bend to the right", "Mandatory turn right", "Parking on the right"],
      ans: 2
    },
    {
      id: 11, category: "signs",
      svg: mand(`<path d="M50 78 V34" stroke="#fff" stroke-width="9" stroke-linecap="round"/><polygon points="31,41 50,18 69,41" fill="#fff"/>`),
      ar: "ماذا تفرض هذه الإشارة الإلزامية؟",
      en: "What does this mandatory sign require?",
      options_ar: ["السير للأمام فقط", "الانعطاف يميناً أو يساراً", "الدوران للخلف", "التوقف الإلزامي"],
      options_en: ["Proceed straight ahead only", "Turn right or left", "Make a U-turn", "Mandatory stop"],
      ans: 0
    },
    {
      id: 12, category: "signs",
      svg: mand(`<path d="M50 24 A26 26 0 0 1 75 44" fill="none" stroke="#fff" stroke-width="7"/><polygon points="79,34 78,51 64,41" fill="#fff"/><path d="M75 56 A26 26 0 0 1 40 74" fill="none" stroke="#fff" stroke-width="7"/><polygon points="48,79 31,73 43,62" fill="#fff"/><path d="M29 66 A26 26 0 0 1 38 27" fill="none" stroke="#fff" stroke-width="7"/><polygon points="29,26 46,24 38,39" fill="#fff"/>`),
      ar: "عند الاقتراب من دوّار غير مزوّد بإشارات ضوئية، لمن تكون الأفضلية؟",
      en: "When approaching an uncontrolled roundabout, who has priority?",
      options_ar: ["للمركبة الأسرع", "للمركبة الأكبر حجماً", "للمركبات القادمة من خارج الدوّار", "للمركبات الموجودة داخل الدوّار"],
      options_en: ["The fastest vehicle", "The largest vehicle", "Vehicles entering the roundabout", "Vehicles already inside the roundabout"],
      ans: 3
    },
    {
      id: 13, category: "signs",
      svg: tri(`<path d="M36 74 V54 Q36 42 50 42 H64" fill="none" stroke="#0f172a" stroke-width="7" stroke-linecap="round"/><polygon points="58,33 73,42 58,51" fill="#0f172a"/>`),
      ar: "ماذا تحذّرك هذه الشاخصة؟",
      en: "What hazard does this warning sign show?",
      options_ar: ["نهاية الطريق", "منعطف خطير نحو اليمين", "جسر متحرك", "طريق مغلق يساراً"],
      options_en: ["Dead end road", "Dangerous bend to the right", "Drawbridge", "Road closed left"],
      ans: 1
    },
    {
      id: 14, category: "signs",
      svg: tri(`<rect x="37" y="40" width="26" height="15" rx="4" fill="#0f172a"/><path d="M35 61 Q44 68 36 75" fill="none" stroke="#0f172a" stroke-width="3.5"/><path d="M62 61 Q53 68 62 75" fill="none" stroke="#0f172a" stroke-width="3.5"/>`),
      ar: "على ماذا تدل علامة الإطارات المتعرّجة داخل المثلث؟",
      en: "What does this skidding car warning sign mean?",
      options_ar: ["طريق وعر وحصى", "مطبات صناعية", "طريق زلق — خفّف السرعة وتجنّب الكبح المفاجئ", "منطقة سباق"],
      options_en: ["Gravel road", "Speed bumps", "Slippery road — reduce speed and avoid harsh braking", "Racing zone"],
      ans: 2
    },
    {
      id: 15, category: "signs",
      svg: tri(`<circle cx="51" cy="36" r="5" fill="#0f172a"/><path d="M51 42 V58 L42 70 M51 58 L60 70 M43 49 H59" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/><line x1="25" y1="76" x2="75" y2="76" stroke="#0f172a" stroke-width="4" stroke-dasharray="8 6"/>`),
      ar: "ماذا تفعل عند رؤية إشارة تحذير ممر المشاة؟",
      en: "What should you do when you see this warning sign?",
      options_ar: ["تخفيف السرعة والاستعداد للتوقف للمشاة", "الضغط على المنبه لتنبيههم", "زيادة السرعة لعبور الممر سريعاً", "الانحراف نحو المسار المعاكس"],
      options_en: ["Slow down and prepare to stop for pedestrians", "Honk to clear them", "Accelerate quickly", "Swerve into opposite lane"],
      ans: 0
    },
    {
      id: 16, category: "signs",
      svg: tri(`<circle cx="42" cy="40" r="5" fill="#0f172a"/><path d="M42 46 V63 M36 53 L48 53 M42 63 L36 74 M42 63 L48 74" stroke="#0f172a" stroke-width="3.5" stroke-linecap="round"/><circle cx="60" cy="46" r="4" fill="#0f172a"/><path d="M60 51 V64 M56 56 L64 56 M60 64 L56 74 M60 64 L64 74" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/>`),
      ar: "ماذا يعني هذا المثلث التحذيري؟",
      en: "What does this triangular sign warn of?",
      options_ar: ["ممر حيوانات", "حديقة سيارات", "ممنوع المشاة", "منطقة أطفال / مدارس — انتبه للعبور المفاجئ"],
      options_en: ["Animal crossing", "Car park", "No pedestrians", "Children / school zone — watch for sudden crossing"],
      ans: 3
    },
    {
      id: 17, category: "signs",
      svg: tri(`<circle cx="46" cy="36" r="4.5" fill="#0f172a"/><path d="M46 42 L40 60 L33 74 M40 60 L50 74 M44 48 L58 55 L68 70" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/><polygon points="56,74 71,74 63,63" fill="#0f172a"/>`),
      ar: "ما مدلول هذه الإشارة التحذيرية؟",
      en: "What does this warning sign indicate?",
      options_ar: ["زراعة أشجار", "أعمال صيانة وحفريات على الطريق", "سوق شعبي", "معبر دراجات"],
      options_en: ["Tree planting", "Roadworks ahead", "Street market", "Bicycle crossing"],
      ans: 1
    },
    {
      id: 18, category: "signs",
      svg: tri(`<line x1="37" y1="45" x2="63" y2="71" stroke="#0f172a" stroke-width="7" stroke-linecap="round"/><line x1="63" y1="45" x2="37" y2="71" stroke="#0f172a" stroke-width="7" stroke-linecap="round"/>`),
      ar: "على ماذا تدل علامة التقاطع (X) داخل المثلث التحذيري؟",
      en: "What does the X inside the warning triangle represent?",
      options_ar: ["نهاية المنع", "موقف قطار", "تقاطع طرق أمامك (غالباً متكافئ بدون أولوية)", "ممنوع العبور"],
      options_en: ["End of restriction", "Train station", "Crossroads / intersection ahead", "Crossing forbidden"],
      ans: 2
    },
    {
      id: 19, category: "signs",
      svg: tri(`<polygon points="24,52 76,74 24,74" fill="#0f172a"/><text x="56" y="55" text-anchor="middle" fill="#0f172a" font-size="15" font-weight="900" font-family="Arial">10%</text>`),
      ar: "ماذا تشير نسبة 10% مع هذا الشكل؟",
      en: "What does this 10% slope warning sign mean?",
      options_ar: ["منحدر خطير (نزول حاد بنسبة 10%) — استعمل الغيار الثقيل", "ضريبة طريق 10%", "انحناء يساري 10 درجات", "رطوبة 10%"],
      options_en: ["Steep descent (10%) — use lower gear", "10% toll", "10-degree left curve", "10% humidity"],
      ans: 0
    },
    {
      id: 20, category: "signs",
      svg: wrap(`<rect x="33" y="10" width="34" height="80" rx="10" fill="#1e293b"/><circle cx="50" cy="28" r="9" fill="#475569"/><circle cx="50" cy="50" r="9" fill="#f59e0b"/><circle cx="50" cy="72" r="9" fill="#475569"/>`),
      ar: "ماذا يجب أن تفعل عندما يضيء الضوء الأصفر الثابت؟",
      en: "What must you do when the steady amber traffic light turns on?",
      options_ar: ["تضاعف سرعتك فوراً لتلحق الإشارة", "تطفئ السيارة في مكانك", "تتوقف بأمان قبل الخط إلا إذا كنت قريباً جداً ويصعب التوقف الآمن", "تستدير للخلف"],
      options_en: ["Double your speed to beat the red light", "Turn off your engine immediately", "Stop safely before the line unless too close to stop safely", "Make a U-turn"],
      ans: 2
    },
    {
      id: 21, category: "signs",
      svg: wrap(`<rect x="10" y="10" width="80" height="80" rx="10" fill="#334155"/><line x1="45" y1="15" x2="45" y2="85" stroke="#fff" stroke-width="5"/><line x1="55" y1="15" x2="55" y2="85" stroke="#fff" stroke-width="5"/>`),
      ar: "ماذا يعني الخط الأبيض المتصل المزدوج في منتصف الطريق؟",
      en: "What does a double solid center line mean?",
      options_ar: ["يُسمح بالتجاوز للسيارات الصغيرة فقط", "يُمنع منعاً باتاً التجاوز أو عبور الخط بالاتجاهين", "خط لوقوف السيارات", "مسار للدراجات"],
      options_en: ["Small cars may overtake", "Overtaking or crossing the line is forbidden both ways", "Parking line", "Bicycle lane"],
      ans: 1
    },
    {
      id: 22, category: "signs",
      svg: wrap(`<rect x="10" y="10" width="80" height="80" rx="10" fill="#334155"/><line x1="50" y1="16" x2="50" y2="84" stroke="#fff" stroke-width="6" stroke-dasharray="13 10"/>`),
      ar: "ما حكم الخط المتقطع في منتصف الطريق؟",
      en: "What does a broken center line allow?",
      options_ar: ["يُسمح بالتجاوز عند التأكد من خلو الطريق وسلامة المسار", "يُمنع التجاوز نهائياً", "الوقوف بمنتصف الطريق", "القيادة للخلف"],
      options_en: ["Overtaking is allowed when the road ahead is clear and safe", "Overtaking strictly prohibited", "Stopping in the middle", "Reversing"],
      ans: 0
    },
    {
      id: 23, category: "signs",
      svg: wrap(`<rect x="8" y="38" width="84" height="24" fill="#475569"/><rect x="38" y="8" width="24" height="84" fill="#475569"/><rect x="44" y="72" width="12" height="18" rx="2" fill="#2563eb"/><rect x="72" y="44" width="18" height="12" rx="2" fill="#ef4444"/><text x="50" y="85" text-anchor="middle" fill="#fff" font-size="9" font-weight="bold">B</text><text x="81" y="53" text-anchor="middle" fill="#fff" font-size="9" font-weight="bold">A</text>`),
      ar: "عند تقاطع متكافئ بدون إشارات أو شواخص، لمن الأفضلية بين (A) و(B)؟",
      en: "At an equal uncontrolled intersection, who has priority between A and B?",
      options_ar: ["للسيارة الزرقاء (B)", "للسيارة التي تطلق المنبه أولاً", "للسيارة ذات اللون الداكن", "للسيارة القادمة من جهة اليمين (A)"],
      options_en: ["Blue car (B)", "Whichever honks first", "Darker vehicle", "Vehicle coming from the right (A)"],
      ans: 3
    },
    {
      id: 24, category: "signs",
      svg: ban(`<rect x="24" y="38" width="32" height="20" rx="2" fill="#0f172a"/><polygon points="56,43 69,43 75,50 75,58 56,58" fill="#0f172a"/><circle cx="33" cy="60" r="5" fill="#fff" stroke="#0f172a" stroke-width="3"/><circle cx="66" cy="60" r="5" fill="#fff" stroke="#0f172a" stroke-width="3"/>`, false),
      ar: "لمن يُوجّه هذا المنع؟",
      en: "Which vehicles does this sign prohibit?",
      options_ar: ["سيارات الأجرة", "الشاحنات ومركبات نقل البضائع الثقيلة", "الدراجات النارية", "سيارات الإسعاف"],
      options_en: ["Taxis", "Trucks and heavy goods vehicles", "Motorcycles", "Ambulances"],
      ans: 1
    },
    {
      id: 25, category: "signs",
      svg: sqBlue(`<text x="50" y="69" text-anchor="middle" fill="#fff" font-size="54" font-weight="900" font-family="Arial">P</text>`),
      ar: "على ماذا تدل هذه اللوحة الزرقاء؟",
      en: "What does this blue square sign indicate?",
      options_ar: ["نقطة شرطة", "ممنوع الوقوف", "موقف مخصص لوقوف السيارات", "محطة وقود"],
      options_en: ["Police post", "No parking", "Designated parking area", "Fuel station"],
      ans: 2
    },
    {
      id: 26, category: "signs",
      svg: ban(`<path d="M62 72 V44 A12 12 0 0 0 38 44 V58" fill="none" stroke="#0f172a" stroke-width="7" stroke-linecap="round"/><polygon points="29,54 38,70 47,54" fill="#0f172a"/>`),
      ar: "ما المناورة الممنوعة بهذه الإشارة؟",
      en: "Which maneuver is forbidden by this sign?",
      options_ar: ["الرجوع للخلف بالمسار", "الدوران الكامل للخلف (U-Turn)", "السير للأمام", "الاصطفاف الموازي"],
      options_en: ["Reversing in lane", "Making a U-turn", "Driving straight", "Parallel parking"],
      ans: 1
    },
    {
      id: 27, category: "signs",
      svg: ban(`<path d="M42 72 V44 Q42 34 52 34 H69" fill="none" stroke="#0f172a" stroke-width="7" stroke-linecap="round"/><polygon points="67,24 81,34 67,44" fill="#0f172a"/>`),
      ar: "ماذا تمنع هذه الشاخصة؟",
      en: "What does this sign prohibit?",
      options_ar: ["الانعطاف نحو اليمين", "الانعطاف نحو اليسار", "دخول الدراجات", "السرعة فوق 40"],
      options_en: ["Turning right", "Turning left", "Bicycles entering", "Speed above 40"],
      ans: 0
    },
    {
      id: 28, category: "signs",
      svg: mand(`<text x="50" y="61" text-anchor="middle" fill="#fff" font-size="34" font-weight="900" font-family="Arial">40</text>`),
      ar: "ماذا تعني الدائرة الزرقاء المكتوب داخلها رقم 40؟",
      en: "What does a blue circle showing 40 require?",
      options_ar: ["السرعة القصوى 40 كم/س", "رقم الطريق 40", "الحد الأدنى الإلزامي للسرعة 40 كم/س في الظروف العادية", "ممنوع تجاوز 40 طن"],
      options_en: ["Maximum speed 40 km/h", "Route number 40", "Minimum mandatory speed of 40 km/h", "Max weight 40 tons"],
      ans: 2
    },
    {
      id: 29, category: "signs",
      svg: wrap(`<circle cx="50" cy="50" r="40" fill="#fff" stroke="#334155" stroke-width="5"/><text x="50" y="60" text-anchor="middle" fill="#64748b" font-size="32" font-weight="900" font-family="Arial">60</text><line x1="25" y1="75" x2="75" y2="25" stroke="#0f172a" stroke-width="4"/><line x1="19" y1="68" x2="68" y2="19" stroke="#0f172a" stroke-width="3"/><line x1="32" y1="81" x2="81" y2="32" stroke="#0f172a" stroke-width="3"/>`),
      ar: "على ماذا تدل هذه الشاخصة البيضاء ذات الخطوط المائلة السوداء؟",
      en: "What does this white sign with diagonal lines over 60 mean?",
      options_ar: ["بدء تحديد السرعة 60", "السرعة الدنيا 60", "تحذير من منحدر", "نهاية قيد السرعة القصوى البالغة 60 كم/س"],
      options_en: ["Start of 60 limit", "Minimum speed 60", "Slope warning", "End of the 60 km/h speed limit"],
      ans: 3
    },
    {
      id: 30, category: "signs",
      svg: ban(`<polygon points="50,18 42,29 58,29" fill="#0f172a"/><polygon points="50,82 42,71 58,71" fill="#0f172a"/><text x="50" y="56" text-anchor="middle" fill="#0f172a" font-size="21" font-weight="900" font-family="Arial">3.5m</text>`, false),
      ar: "ماذا يعني السهمان العلوي والسفلي مع الرقم 3.5m؟",
      en: "What do the vertical triangles and 3.5m indicate?",
      options_ar: ["الحد الأقصى لطول السيارة", "الحد الأقصى المسموح به لارتفاع المركبة وحمولتها 3.5 متر", "عرض الطريق 3.5 متر", "عمق النفق 3.5 متر"],
      options_en: ["Max vehicle length", "Maximum allowed vehicle height is 3.5 m", "Road width 3.5 m", "Tunnel depth 3.5 m"],
      ans: 1
    },
    {
      id: 31, category: "signs",
      svg: ban(`<polygon points="18,50 29,42 29,58" fill="#0f172a"/><polygon points="82,50 71,42 71,58" fill="#0f172a"/><text x="50" y="56" text-anchor="middle" fill="#0f172a" font-size="19" font-weight="900" font-family="Arial">2.2m</text>`, false),
      ar: "على ماذا يدل السهمان الجانبيان مع الرقم 2.2m؟",
      en: "What do the side triangles and 2.2m indicate?",
      options_ar: ["المسافة بين السيارات", "ارتفاع الجسر", "الحد الأقصى المسموح به لعرض المركبة 2.2 متر", "طول الشاحنة"],
      options_en: ["Gap between cars", "Bridge height", "Maximum allowed vehicle width is 2.2 m", "Truck length"],
      ans: 2
    },
    {
      id: 32, category: "signs",
      svg: ban(`<text x="50" y="58" text-anchor="middle" fill="#0f172a" font-size="26" font-weight="900" font-family="Arial">5.5t</text>`, false),
      ar: "ما مدلول الرمز 5.5t داخل دائرة المنع الحمراء؟",
      en: "What does 5.5t inside a red prohibitory circle mean?",
      options_ar: ["يُمنع دخول المركبات التي يتجاوز وزنها الإجمالي 5.5 طن", "مدة الوقوف 5.5 ساعة", "السرعة القصوى 55", "عرض الطريق 5.5 متر"],
      options_en: ["No vehicles exceeding 5.5 tons gross weight", "5.5-hour parking", "Max speed 55", "5.5 m wide road"],
      ans: 0
    },
    {
      id: 33, category: "signs",
      svg: ban(`<circle cx="50" cy="30" r="6" fill="#0f172a"/><path d="M50 37 V58 L41 73 M50 58 L59 73 M39 47 H61" stroke="#0f172a" stroke-width="5" stroke-linecap="round"/>`),
      ar: "على ماذا تدل هذه الإشارة؟",
      en: "What does this circular sign forbid?",
      options_ar: ["دخول الدراجات", "ممر مشاة", "منطقة ألعاب", "ممنوع مرور المشاة"],
      options_en: ["Bicycles entering", "Pedestrian crossing", "Play area", "No pedestrians allowed"],
      ans: 3
    },
    {
      id: 34, category: "signs",
      svg: ban(`<circle cx="34" cy="60" r="10" fill="none" stroke="#0f172a" stroke-width="4"/><circle cx="66" cy="60" r="10" fill="none" stroke="#0f172a" stroke-width="4"/><path d="M34 60 L47 42 H60 L66 60 M47 42 L51 60 H34" fill="none" stroke="#0f172a" stroke-width="3.5"/>`),
      ar: "لمن يُوجّه هذا المنع؟",
      en: "Who is prohibited by this sign?",
      options_ar: ["المشاة", "الدراجات الهوائية", "الحافلات", "الشاحنات"],
      options_en: ["Pedestrians", "Bicycles", "Buses", "Trucks"],
      ans: 1
    },
    {
      id: 35, category: "signs",
      svg: mand(`<circle cx="33" cy="60" r="10" fill="none" stroke="#fff" stroke-width="4"/><circle cx="67" cy="60" r="10" fill="none" stroke="#fff" stroke-width="4"/><path d="M33 60 L46 42 H60 L67 60 M46 42 L51 60 H33" fill="none" stroke="#fff" stroke-width="3.5"/>`),
      ar: "ما الفرق بين هذه الشاخصة الزرقاء وشارة المنع الحمراء؟",
      en: "What does this blue circular bicycle sign mean?",
      options_ar: ["ممنوع مرور الدراجات", "ورشة تصليح دراجات", "مسار إلزامي ومخصّص للدراجات الهوائية", "موقف سيارات"],
      options_en: ["No bicycles", "Bike repair shop", "Mandatory cycle path", "Car parking"],
      ans: 2
    },
    {
      id: 36, category: "signs",
      svg: mand(`<line x1="28" y1="28" x2="67" y2="67" stroke="#fff" stroke-width="9" stroke-linecap="round"/><polygon points="72,49 74,74 49,72" fill="#fff"/>`),
      ar: "ماذا تفرض هذه الإشارة الإلزامية قبل الجزيرة الوسطية أو الحاجز؟",
      en: "What does this downward-right blue arrow sign require?",
      options_ar: ["إلزامية المرور عن يمين الحاجز أو التزام المسار الأيمن", "المرور عن اليسار فقط", "الانعطاف للخلف", "التوقف الكامل"],
      options_en: ["Keep right / pass on the right side of the obstacle", "Keep left only", "Make a U-turn", "Full stop"],
      ans: 0
    },
    {
      id: 37, category: "signs",
      svg: tri(`<polygon points="24,74 76,52 76,74" fill="#0f172a"/><text x="45" y="55" text-anchor="middle" fill="#0f172a" font-size="14" font-weight="900" font-family="Arial">12%</text>`),
      ar: "ما مدلول هذا الشكل المائل للأعلى مع نسبة 12%؟",
      en: "What does this upward 12% slope sign indicate?",
      options_ar: ["نزول حاد", "مرتفع (صعود حاد بنسبة 12%) أمامك", "حد السرعة 12 كم/س", "نسبة التزحلق 12%"],
      options_en: ["Steep descent", "Steep uphill ascent (12%) ahead", "Speed limit 12 km/h", "12% slip risk"],
      ans: 1
    },
    {
      id: 38, category: "signs",
      svg: tri(`<path d="M56 76 V60 Q56 54 45 52 Q36 50 38 42 L48 33" fill="none" stroke="#0f172a" stroke-width="6.5" stroke-linecap="round"/><polygon points="39,29 56,28 52,44" fill="#0f172a"/>`),
      ar: "على ماذا تحذّرك هذه الإشارة؟",
      en: "What does this double-bend warning sign show?",
      options_ar: ["طريق مستقيم", "موقف شاحنات", "منعطفات متتالية خطيرة (أولها لليسار ثم اليمين)", "إشارة ضوئية"],
      options_en: ["Straight road", "Truck stop", "Dangerous double bend (first left, then right)", "Traffic light"],
      ans: 2
    },
    {
      id: 39, category: "signs",
      svg: tri(`<path d="M36 75 L36 58 L44 43 M64 75 L64 58 L56 43" fill="none" stroke="#0f172a" stroke-width="6" stroke-linecap="round"/>`),
      ar: "ماذا تعني الخطوط المقتربة داخل المثلث التحذيري؟",
      en: "What hazard does this warning sign show?",
      options_ar: ["توسّع الطريق", "نهاية الطريق السريع", "تقاطع رباعي", "الطريق يضيق من الجانبين أمامك"],
      options_en: ["Road widens", "End of highway", "Four-way junction", "Road narrows on both sides ahead"],
      ans: 3
    },
    {
      id: 40, category: "signs",
      svg: tri(`<path d="M22 72 H36 Q50 48 64 72 H78" fill="#0f172a"/>`),
      ar: "ماذا تفعل عند رؤية إشارة المطب/الطريق غير المستوي؟",
      en: "What should you do when seeing this hump / speed bump sign?",
      options_ar: ["تخفيف السرعة قبل الوصول حفاظاً على الثبات ونظام التعليق", "زيادة السرعة لتخطيه سريعاً", "الكبح فوق قمته بقوة", "الاتجاه نحو المسار المعاكس"],
      options_en: ["Slow down before reaching it to protect stability and suspension", "Speed up over it", "Brake hard on top of it", "Swerve to opposite lane"],
      ans: 0
    },
    {
      id: 41, category: "signs",
      svg: tri(`<polygon points="62,36 74,74 52,74" fill="#0f172a"/><circle cx="44" cy="48" r="3.5" fill="#0f172a"/><circle cx="38" cy="60" r="4" fill="#0f172a"/><circle cx="47" cy="67" r="3" fill="#0f172a"/>`),
      ar: "ما الخطر الممثّل داخل هذا المثلث؟",
      en: "What hazard is shown on this warning sign?",
      options_ar: ["تساقط ثلوج", "خطر تساقط صخور وحجارة من المنحدر", "طريق قيد الرصف", "حيوانات برية"],
      options_en: ["Falling snow", "Falling rocks ahead", "Fresh asphalt", "Wild animals"],
      ans: 1
    },
    {
      id: 42, category: "signs",
      svg: tri(`<path d="M40 42 V72" stroke="#0f172a" stroke-width="5.5"/><polygon points="32,64 40,76 48,64" fill="#0f172a"/><path d="M60 72 V42" stroke="#0f172a" stroke-width="5.5"/><polygon points="52,50 60,38 68,50" fill="#0f172a"/>`),
      ar: "على ماذا تدل هذه الإشارة التحذيرية؟",
      en: "What do the two opposing arrows inside the triangle mean?",
      options_ar: ["طريق باتجاه واحد", "ممنوع التجاوز", "تحذير من طريق باتجاهين (حركة مرور قادمة بالاتجاه المعاكس)", "مساران بنفس الاتجاه"],
      options_en: ["One-way road", "No overtaking", "Two-way traffic ahead", "Two lanes same direction"],
      ans: 2
    },
    {
      id: 43, category: "signs",
      svg: tri(`<rect x="42" y="34" width="16" height="40" rx="3" fill="#1e293b"/><circle cx="50" cy="43" r="4" fill="#ef4444"/><circle cx="50" cy="54" r="4" fill="#f59e0b"/><circle cx="50" cy="65" r="4" fill="#22c55e"/>`),
      ar: "ماذا تُنبّهك هذه الشاخصة؟",
      en: "What does this warning sign alert you to?",
      options_ar: ["إشارات ضوئية أمامك — استعد للتخفيف أو التوقف", "منطقة وقوف", "طريق مغلق ليلاً", "نهاية الطريق"],
      options_en: ["Traffic signals ahead — be ready to slow or stop", "Parking zone", "Road closed at night", "Dead end"],
      ans: 0
    },
    {
      id: 44, category: "signs",
      svg: sqBlue(`<rect x="42" y="34" width="16" height="46" fill="#fff"/><rect x="26" y="22" width="48" height="14" fill="#dc2626"/>`),
      ar: "ماذا تعني اللوحة الزرقاء ذات الشريط الأحمر العلوي على شكل حرف T؟",
      en: "What does this blue sign with a red bar at the top mean?",
      options_ar: ["موقف حافلات", "تقاطع رئيسي", "طريق سريع", "طريق مسدود غير نافذ"],
      options_en: ["Bus stop", "Main junction", "Highway", "Dead end / no through road"],
      ans: 3
    },
    {
      id: 45, category: "signs",
      svg: wrap(`<rect x="24" y="10" width="52" height="80" rx="8" fill="#1d4ed8"/><path d="M50 76 V34" stroke="#fff" stroke-width="9" stroke-linecap="round"/><polygon points="34,40 50,18 66,40" fill="#fff"/>`),
      ar: "على ماذا تدل هذه اللوحة المستطيلة الزرقاء؟",
      en: "What does this rectangular blue sign with an upward arrow signify?",
      options_ar: ["ممر مشاة", "طريق باتجاه واحد فقط (يُمنع السير عكس السهم)", "نفق أمامك", "اتجاه المستشفى"],
      options_en: ["Pedestrian crossing", "One-way street", "Tunnel ahead", "Hospital direction"],
      ans: 1
    },
    {
      id: 46, category: "signs",
      svg: wrap(`<polygon points="50,8 92,50 50,92 8,50" fill="#fff" stroke="#0f172a" stroke-width="4"/><polygon points="50,20 80,50 50,80 20,50" fill="#facc15" stroke="#0f172a" stroke-width="2.5"/>`),
      ar: "ماذا تعني إشارة المعين الأصفر المحاط بالأبيض؟",
      en: "What does this yellow diamond sign mean?",
      options_ar: ["أعطِ الأفضلية", "تقاطع خطر", "طريق رئيسي لك فيه حق الأفضلية على التقاطعات القادمة", "طريق زلق"],
      options_en: ["Give way", "Dangerous junction", "Priority road — you have right of way", "Slippery road"],
      ans: 2
    },
    {
      id: 47, category: "signs",
      svg: wrap(`<polygon points="50,8 92,50 50,92 8,50" fill="#fff" stroke="#0f172a" stroke-width="4"/><polygon points="50,20 80,50 50,80 20,50" fill="#facc15" stroke="#0f172a" stroke-width="2.5"/><line x1="25" y1="75" x2="75" y2="25" stroke="#0f172a" stroke-width="7"/>`),
      ar: "على ماذا تدل هذه الشاخصة الصفراء المشطوبة بخط أسود؟",
      en: "What does this crossed-out yellow diamond sign indicate?",
      options_ar: ["نهاية الطريق الرئيسي ذي الأولوية", "ممنوع التوقف", "بدء طريق سريع", "مسموح الدوران"],
      options_en: ["End of priority road", "No stopping", "Start of highway", "U-turn allowed"],
      ans: 0
    },
    {
      id: 48, category: "signs",
      svg: wrap(`<line x1="16" y1="22" x2="84" y2="78" stroke="#fff" stroke-width="14"/><line x1="84" y1="22" x2="16" y2="78" stroke="#fff" stroke-width="14"/><line x1="16" y1="22" x2="84" y2="78" stroke="#dc2626" stroke-width="9"/><line x1="84" y1="22" x2="16" y2="78" stroke="#dc2626" stroke-width="9"/>`),
      ar: "أين تُوضع علامة الصليب المائل الأحمر والأبيض (صليب سانت أندرو)؟",
      en: "Where is this red-and-white X cross (St. Andrew's cross) placed?",
      options_ar: ["داخل مواقف السيارات", "أمام المدارس", "داخل الدوّارات", "عند معبر سكة حديد (تقاطع قطار) لتنبيهك للتوقف والتحقق"],
      options_en: ["Inside car parks", "Outside schools", "Inside roundabouts", "At a railway level crossing"],
      ans: 3
    },
    {
      id: 49, category: "signs",
      svg: sqBlue(`<text x="50" y="69" text-anchor="middle" fill="#fff" font-size="52" font-weight="900" font-family="Arial">H</text><rect x="64" y="20" width="16" height="6" fill="#ef4444"/><rect x="69" y="15" width="6" height="16" fill="#ef4444"/>`),
      ar: "على ماذا تدل هذه اللوحة الزرقاء بحرف (H)؟",
      en: "What does this blue H sign indicate?",
      options_ar: ["مهبط طائرات", "مشفى قريب — حافظ على الهدوء وتجنب المنبه", "فندق فقط", "محطة قطار"],
      options_en: ["Helipad", "Hospital nearby — keep quiet and avoid horn", "Hotel only", "Train station"],
      ans: 1
    },
    {
      id: 50, category: "signs",
      svg: wrap(`<rect x="10" y="10" width="80" height="80" rx="10" fill="#334155"/><line x1="44" y1="15" x2="44" y2="85" stroke="#fff" stroke-width="5"/><line x1="56" y1="16" x2="56" y2="84" stroke="#fff" stroke-width="5" stroke-dasharray="12 9"/>`),
      ar: "عند وجود خط متصل من جهة ومتقطع من الجهة الأخرى، لمن يُسمح بالتجاوز؟",
      en: "When there is a solid line alongside a broken line, who may overtake?",
      options_ar: ["للجهة التي على يسار الخط المتصل فقط", "لكلا الاتجاهين في نفس الوقت", "للمركبات الموجودة بجانب الخط المتقطع فقط عند خلو الطريق", "ممنوع للجميع"],
      options_en: ["Solid-line side only", "Both directions anytime", "Vehicles on the broken-line side only when safe", "Forbidden for all"],
      ans: 2
    },

    // ================== 51-100: ميكانيك وصيانة وأنظمة المركبة ==================
    {
      id: 51, category: "mechanics",
      svg: dash("#111827", `<path d="M26 56 L32 45 H58 L67 49 L77 42 L79 47 L69 57 L62 63 H30 Z" fill="#ef4444"/><rect x="40" y="38" width="12" height="5" fill="#ef4444"/><path d="M80 54 C84 62 76 68 80 68 C84 68 84 62 80 54 Z" fill="#ef4444"/>`),
      ar: "ماذا تفعل إذا أضاءت لمبة ضغط الزيت الحمراء أثناء القيادة؟",
      en: "What should you do if the red oil pressure warning light comes on?",
      options_ar: ["تكمل السير حتى موعد الصيانة", "تضغط على البنزين بقوة", "تتوقف بأمان فوراً وتطفئ المحرك وتفحص مستوى الزيت", "تشغّل المكيّف"],
      options_en: ["Continue until next service", "Rev the engine harder", "Stop safely right away, turn off the engine, and check oil level", "Turn on the A/C"],
      ans: 2
    },
    {
      id: 52, category: "mechanics",
      svg: dash("#111827", `<line x1="50" y1="24" x2="50" y2="61" stroke="#ef4444" stroke-width="6" stroke-linecap="round"/><circle cx="50" cy="64" r="9" fill="#ef4444"/><path d="M24 72 Q35 66 46 72 T68 72 T78 72" fill="none" stroke="#ef4444" stroke-width="4"/>`),
      ar: "على ماذا يدل هذا الرمز الأحمر بلوحة العدادات؟",
      en: "What does this red dashboard symbol warn of?",
      options_ar: ["ارتفاع حرارة المحرك — توقف بأمان ولا تفتح الغطاء ساخناً", "نفاد الوقود", "باب مفتوح", "انخفاض حرارة المكيّف"],
      options_en: ["Engine overheating — stop safely and never open radiator cap hot", "Low fuel", "Door open", "Cold A/C setting"],
      ans: 0
    },
    {
      id: 53, category: "mechanics",
      svg: dash("#111827", `<rect x="24" y="37" width="52" height="36" rx="4" fill="none" stroke="#ef4444" stroke-width="5"/><rect x="31" y="30" width="9" height="6" fill="#ef4444"/><rect x="60" y="30" width="9" height="6" fill="#ef4444"/><text x="36" y="61" fill="#ef4444" font-size="18" font-weight="bold" text-anchor="middle">-</text><text x="64" y="61" fill="#ef4444" font-size="18" font-weight="bold" text-anchor="middle">+</text>`),
      ar: "إذا بقيت لمبة البطارية مضاءة والمحرك يعمل، فما السبب الأرجح؟",
      en: "If the battery light stays on while the engine is running, what is most likely wrong?",
      options_ar: ["المسّاحات لا تعمل", "زيادة ضغط الإطارات", "نقص سائل الزجاج", "خلل في نظام الشحن (الدينامو أو السير أو البطارية)"],
      options_en: ["Wipers broken", "Over-inflated tires", "Low washer fluid", "Charging system fault (alternator, belt, or battery)"],
      ans: 3
    },
    {
      id: 54, category: "mechanics",
      svg: dash("#111827", `<path d="M27 45 H37 L42 38 H60 L63 45 H74 V65 H66 L61 70 H39 L34 65 H27 Z" fill="none" stroke="#f59e0b" stroke-width="5" stroke-linejoin="round"/><line x1="47" y1="32" x2="55" y2="32" stroke="#f59e0b" stroke-width="5" stroke-linecap="round"/>`),
      ar: "ماذا تعني إضاءة لمبة فحص المحرك (Check Engine) باللون البرتقالي؟",
      en: "What does the amber Check Engine light indicate?",
      options_ar: ["تم تفعيل مثبت السرعة", "وجود خلل في المحرك أو أحد حساساته يحتاج فحصاً", "الوقود ممتلئ", "السيارة في وضعية الرياضة"],
      options_en: ["Cruise control active", "Fault in the engine or its sensors needing inspection", "Fuel tank full", "Sport mode active"],
      ans: 1
    },
    {
      id: 55, category: "mechanics",
      svg: dash("#111827", `<circle cx="50" cy="50" r="24" fill="none" stroke="#f59e0b" stroke-width="4.5"/><path d="M21 36 A33 33 0 0 0 21 64 M79 36 A33 33 0 0 1 79 64" fill="none" stroke="#f59e0b" stroke-width="4.5"/><text x="50" y="56" text-anchor="middle" fill="#f59e0b" font-size="16" font-weight="900" font-family="Arial">ABS</text>`),
      ar: "ما مدلول إضاءة لمبة (ABS) أثناء القيادة؟",
      en: "What does the illuminated ABS warning light mean?",
      options_ar: ["السيارة أصبحت دفعاً رباعياً", "بطارية المفتاح ضعيفة", "خلل في نظام منع انغلاق المكابح (وقد تنغلق العجلات بالكبح القوي)", "تعطل المكيّف"],
      options_en: ["4WD engaged", "Key fob battery low", "Fault in Anti-lock Braking System (wheels may lock on hard braking)", "A/C fault"],
      ans: 2
    },
    {
      id: 56, category: "mechanics",
      svg: dash("#111827", `<path d="M35 30 Q22 48 30 68 H70 Q78 48 65 30" fill="none" stroke="#f59e0b" stroke-width="5" stroke-linejoin="round"/><line x1="50" y1="39" x2="50" y2="55" stroke="#f59e0b" stroke-width="5" stroke-linecap="round"/><circle cx="50" cy="62" r="2.8" fill="#f59e0b"/>`),
      ar: "على ماذا تشير لمبة (TPMS) الصفراء؟",
      en: "What does this TPMS warning symbol tell you?",
      options_ar: ["انخفاض ضغط الهواء في أحد الإطارات أو أكثر", "تآكل شمعات الإشعال", "فتح الصندوق الخلفي", "انتهاء مدة التأمين"],
      options_en: ["Low air pressure in one or more tires", "Worn spark plugs", "Trunk open", "Insurance expired"],
      ans: 0
    },
    {
      id: 57, category: "mechanics",
      svg: dash("#111827", `<circle cx="41" cy="34" r="7" fill="#ef4444"/><path d="M41 44 L48 60 L66 60 M48 60 L37 68" stroke="#ef4444" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="62" cy="40" r="10" fill="none" stroke="#ef4444" stroke-width="4.5"/>`),
      ar: "ما المشكلة التي تحذّر منها هذه اللمبة الحمراء؟",
      en: "Which system fault does this red warning icon show?",
      options_ar: ["إغلاق الأبواب", "تفعيل قفل الأطفال", "انخفاض مستوى ماء المسّاحات", "عطل في نظام الوسائد الهوائية (Airbag)"],
      options_en: ["Door lock active", "Child lock engaged", "Low washer fluid", "Malfunction in the airbag / SRS system"],
      ans: 3
    },
    {
      id: 58, category: "mechanics",
      svg: dash("#111827", `<circle cx="50" cy="50" r="22" fill="none" stroke="#ef4444" stroke-width="4.5"/><path d="M21 36 A33 33 0 0 0 21 64 M79 36 A33 33 0 0 1 79 64" fill="none" stroke="#ef4444" stroke-width="4.5"/><line x1="50" y1="36" x2="50" y2="53" stroke="#ef4444" stroke-width="5" stroke-linecap="round"/><circle cx="50" cy="61" r="3" fill="#ef4444"/>`),
      ar: "ماذا يعني بقاء لمبة (!) الحمراء مضاءة؟",
      en: "What does the red (!) brake indicator mean?",
      options_ar: ["تجاوز السرعة", "فرامل اليد مشدودة أو نقص خطير في سائل المكابح", "إطفاء الأضواء الأمامية", "انسداد فلتر المكيّف"],
      options_en: ["Overspeed alert", "Handbrake engaged or dangerously low brake fluid", "Headlights off", "Clogged cabin filter"],
      ans: 1
    },
    {
      id: 59, category: "mechanics",
      svg: mech(`<rect x="24" y="24" width="52" height="52" rx="6" fill="#475569"/><line x1="34" y1="24" x2="34" y2="76" stroke="#94a3b8" stroke-width="3"/><line x1="44" y1="24" x2="44" y2="76" stroke="#94a3b8" stroke-width="3"/><line x1="54" y1="24" x2="54" y2="76" stroke="#94a3b8" stroke-width="3"/><line x1="64" y1="24" x2="64" y2="76" stroke="#94a3b8" stroke-width="3"/><rect x="42" y="16" width="16" height="8" rx="2" fill="#dc2626"/>`),
      ar: "ما الوظيفة الرئيسية للرادياتير (المبرد) في المركبة؟",
      en: "What is the main function of the radiator?",
      options_ar: ["تخزين الوقود", "رفع جهد البطارية", "تبديد حرارة سائل التبريد لمنع سخونة المحرك", "تقوية ضغط الإطارات"],
      options_en: ["Storing fuel", "Boosting battery voltage", "Dissipating heat from engine coolant to prevent overheating", "Increasing tire pressure"],
      ans: 2
    },
    {
      id: 60, category: "mechanics",
      svg: mech(`<rect x="22" y="34" width="56" height="40" rx="5" fill="#1e293b"/><rect x="30" y="25" width="10" height="9" fill="#64748b"/><rect x="60" y="25" width="10" height="9" fill="#dc2626"/><path d="M52 43 L43 56 H51 L48 67 L58 53 H50 Z" fill="#facc15"/>`),
      ar: "ما الدور الرئيسي للبطارية في السيارة؟",
      en: "What is the primary role of the car battery?",
      options_ar: ["توفير الكهرباء لتشغيل المحرك والأجهزة عند إطفائه", "تبريد الزيت", "تقليل صوت العادم", "تصفية البنزين"],
      options_en: ["Supplying electricity to start the engine and run accessories when off", "Cooling engine oil", "Reducing exhaust noise", "Filtering gasoline"],
      ans: 0
    },
    {
      id: 61, category: "mechanics",
      svg: mech(`<circle cx="50" cy="50" r="24" fill="#334155" stroke="#0f172a" stroke-width="4"/><circle cx="50" cy="50" r="10" fill="#94a3b8"/><path d="M50 32 L44 49 H51 L47 64 L57 47 H50 Z" fill="#facc15"/>`),
      ar: "ما وظيفة الدينامو (المولّد الكهربائي / Alternator)؟",
      en: "What does the alternator do?",
      options_ar: ["ضخ ماء التبريد", "شحن البطارية وتزويد الأجهزة بالكهرباء أثناء عمل المحرك", "التحكم في نظام ABS", "إيقاف المحرك عند الحرارة"],
      options_en: ["Pumping coolant", "Charging the battery and powering electricals while running", "Controlling ABS", "Shutting off an overheated engine"],
      ans: 1
    },
    {
      id: 62, category: "mechanics",
      svg: mech(`<rect x="43" y="18" width="14" height="22" rx="3" fill="#fff" stroke="#475569" stroke-width="3"/><rect x="38" y="40" width="24" height="14" rx="2" fill="#64748b"/><rect x="44" y="54" width="12" height="16" fill="#94a3b8"/><path d="M46 76 L50 83 L54 76" fill="none" stroke="#f59e0b" stroke-width="4"/>`),
      ar: "ما وظيفة شمعات الإشعال (البواجي) في محرك البنزين؟",
      en: "What is the function of spark plugs in a petrol engine?",
      options_ar: ["تنظيف الزيت", "تثبيت العجلات", "ضخ الهواء للمكيّف", "إشعال خليط الوقود والهواء داخل الأسطوانات"],
      options_en: ["Cleaning oil", "Securing wheels", "Pumping A/C air", "Igniting the air-fuel mixture inside cylinders"],
      ans: 3
    },
    {
      id: 63, category: "mechanics",
      svg: mech(`<rect x="22" y="28" width="56" height="44" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="4"/><line x1="32" y1="28" x2="32" y2="72" stroke="#d97706" stroke-width="3"/><line x1="42" y1="28" x2="42" y2="72" stroke="#d97706" stroke-width="3"/><line x1="52" y1="28" x2="52" y2="72" stroke="#d97706" stroke-width="3"/><line x1="62" y1="28" x2="62" y2="72" stroke="#d97706" stroke-width="3"/>`),
      ar: "ما هي فائدة فلتر الهواء في المحرك؟",
      en: "What does the engine air filter do?",
      options_ar: ["تقليل حرارة الفرامل", "زيادة سعة الخزان", "تنقية الهواء الداخل للمحرك من الغبار والشوائب", "توليد الكهرباء"],
      options_en: ["Cooling brakes", "Expanding tank capacity", "Filtering dust and debris from incoming engine air", "Generating electricity"],
      ans: 2
    },
    {
      id: 64, category: "mechanics",
      svg: mech(`<rect x="33" y="26" width="34" height="48" rx="6" fill="#2563eb"/><rect x="37" y="21" width="26" height="7" rx="2" fill="#94a3b8"/><path d="M50 39 C44 49 44 57 50 57 C56 57 56 49 50 39 Z" fill="#facc15"/>`),
      ar: "لماذا يتم استبدال فلتر الزيت دورياً؟",
      en: "Why must the oil filter be replaced regularly?",
      options_ar: ["لحجز الشوائب وبرادة المعادن ومنع تلف المحرك", "لتغيير لون السيارة", "لتبريد الزجاج", "لتحسين صوت المنبه"],
      options_en: ["To trap metal shavings and contaminants protecting the engine", "To change car color", "To cool windows", "To improve horn sound"],
      ans: 0
    },
    {
      id: 65, category: "mechanics",
      svg: mech(`<circle cx="34" cy="40" r="13" fill="none" stroke="#334155" stroke-width="6"/><circle cx="64" cy="62" r="10" fill="none" stroke="#334155" stroke-width="5"/><line x1="42" y1="29" x2="72" y2="56" stroke="#0f172a" stroke-width="4"/><line x1="23" y1="47" x2="56" y2="70" stroke="#0f172a" stroke-width="4"/>`),
      ar: "ما وظيفة سير/جنزير التوقيت (التايمنج) في المحرك؟",
      en: "What is the role of the timing belt or chain?",
      options_ar: ["تشغيل النوافذ الكهربائية", "مزامنة دوران عمود الكرنك والكامات لفتح وإغلاق الصمامات بوقتها", "تنظيف المكيّف", "ضبط ساعة التابلو"],
      options_en: ["Powering electric windows", "Synchronizing crankshaft and camshaft for proper valve timing", "Cleaning A/C", "Setting dashboard clock"],
      ans: 1
    },
    {
      id: 66, category: "mechanics",
      svg: mech(`<line x1="30" y1="74" x2="68" y2="26" stroke="#334155" stroke-width="5" stroke-linecap="round"/><circle cx="71" cy="22" r="6" fill="none" stroke="#dc2626" stroke-width="4"/><line x1="33" y1="67" x2="40" y2="72" stroke="#15803d" stroke-width="4"/><line x1="41" y1="57" x2="48" y2="62" stroke="#f59e0b" stroke-width="4"/>`),
      ar: "ما الوضع الصحيح لفحص مستوى زيت المحرك بالعصا (Dipstick)؟",
      en: "What is the correct condition for checking engine oil with the dipstick?",
      options_ar: ["أثناء سير السيارة بسرعة 40 كم/س", "على منحدر حاد والمحرك يغلي", "على أرض مستوية والمحرك مطفأ بعد دقائق من التوقف", "بدون إطفاء المحرك"],
      options_en: ["While driving at 40 km/h", "On a steep slope while hot", "On level ground with the engine off after cooling briefly", "With engine running"],
      ans: 2
    },
    {
      id: 67, category: "mechanics",
      svg: mech(`<rect x="28" y="48" width="44" height="14" rx="4" fill="#475569"/><rect x="35" y="40" width="30" height="8" rx="3" fill="#dc2626"/><path d="M40 33 Q36 25 42 19 M52 33 Q48 25 54 19 M63 33 Q59 25 65 19" stroke="#ef4444" stroke-width="3.5" fill="none" stroke-linecap="round"/>`),
      ar: "ما الخطر الرئيسي عند فتح غطاء الرادياتير والمحرك شديد السخونة؟",
      en: "What is the main danger of opening a hot radiator cap?",
      options_ar: ["انطفاء الأضواء", "تلف المسّاحات", "إفراغ البطارية", "اندفاع بخار وسائل ساخن تحت ضغط عالٍ يسبّب حروقاً خطيرة"],
      options_en: ["Lights turning off", "Wiper damage", "Draining battery", "Pressurized scalding steam/coolant spraying out causing severe burns"],
      ans: 3
    },
    {
      id: 68, category: "mechanics",
      svg: mech(`<rect x="26" y="24" width="48" height="52" rx="10" fill="#1e293b"/><line x1="36" y1="26" x2="36" y2="74" stroke="#94a3b8" stroke-width="4" stroke-dasharray="10 6"/><line x1="50" y1="26" x2="50" y2="74" stroke="#94a3b8" stroke-width="4" stroke-dasharray="10 6"/><line x1="64" y1="26" x2="64" y2="74" stroke="#94a3b8" stroke-width="4" stroke-dasharray="10 6"/>`),
      ar: "ما الحد الأدنى القانوني المتعارف عليه لعمق نقشة الإطار (الفرزة)؟",
      en: "What is the standard minimum legal tire tread depth?",
      options_ar: ["1.6 ملم", "0.2 ملم", "10 ملم", "50 ملم"],
      options_en: ["1.6 mm", "0.2 mm", "10 mm", "50 mm"],
      ans: 0
    },
    {
      id: 69, category: "mechanics",
      svg: mech(`<path d="M26 52 A24 24 0 1 1 74 52 L70 68 H30 Z" fill="#1e293b"/><circle cx="50" cy="48" r="11" fill="#94a3b8"/><line x1="20" y1="70" x2="80" y2="70" stroke="#dc2626" stroke-width="4"/>`),
      ar: "ما أثر القيادة المستمرة بإطارات منخفضة الضغط؟",
      en: "What happens when you drive regularly on under-inflated tires?",
      options_ar: ["تقليل استهلاك الوقود", "تحسّن الكبح بالمطر", "تآكل سريع بأطراف الإطار وزيادة استهلاك الوقود وضعف الثبات", "إطالة عمر الإطار"],
      options_en: ["Lower fuel consumption", "Better wet braking", "Faster edge wear, higher fuel use, and weaker stability", "Longer tire life"],
      ans: 2
    },
    {
      id: 70, category: "mechanics",
      svg: mech(`<circle cx="50" cy="50" r="28" fill="#cbd5e1" stroke="#475569" stroke-width="4"/><circle cx="50" cy="50" r="9" fill="#334155"/><path d="M62 24 A29 29 0 0 1 78 55 L66 54 A17 17 0 0 0 56 35 Z" fill="#dc2626"/>`),
      ar: "كيف تعمل المكابح القرصية (الديسكات والكوليهات) على إيقاف السيارة؟",
      en: "How do disc brakes slow down or stop the vehicle?",
      options_ar: ["بتوليد شحنة كهربائية", "بتحويل الطاقة الحركية إلى حرارة عبر الاحتكاك بين الفحمات والقرص", "بتفريغ هواء الإطارات", "بعكس دوران المحرك"],
      options_en: ["Generating electricity", "Converting kinetic energy into heat via friction between pads and rotor", "Deflating tires", "Reversing engine rotation"],
      ans: 1
    },
    {
      id: 71, category: "mechanics",
      svg: mech(`<rect x="42" y="18" width="16" height="64" rx="4" fill="#475569"/><path d="M35 28 L65 36 L35 44 L65 52 L35 60 L65 68" fill="none" stroke="#dc2626" stroke-width="4.5" stroke-linejoin="round"/>`),
      ar: "ما وظيفة ممتص الصدمات (الأمورتيسور) في نظام التعليق؟",
      en: "What is the purpose of shock absorbers in the suspension?",
      options_ar: ["رفع حرارة المقصورة", "تشغيل القير التلقائي", "زيادة سرعة المحرك", "إخماد الارتدادات وإبقاء الإطارات ملتصقة بسطح الطريق"],
      options_en: ["Heating the cabin", "Operating automatic gearbox", "Increasing engine speed", "Damping oscillations to keep tires firmly on the road"],
      ans: 3
    },
    {
      id: 72, category: "mechanics",
      svg: mech(`<rect x="18" y="47" width="38" height="16" rx="3" fill="#475569"/><circle cx="66" cy="48" r="10" fill="#60a5fa" opacity="0.75"/><circle cx="77" cy="40" r="8" fill="#60a5fa" opacity="0.6"/>`),
      ar: "على ماذا يدل عادةً خروج دخان أزرق مستمر من العادم؟",
      en: "What does continuous blue exhaust smoke usually indicate?",
      options_ar: ["احتراق زيت المحرك داخل غرفة الاحتراق", "نقاء تام للوقود", "نفاد ماء المسّاحات", "إطار مثقوب"],
      options_en: ["Engine oil burning inside the combustion chamber", "Pure fuel burn", "Empty washer fluid", "Flat tire"],
      ans: 0
    },
    {
      id: 73, category: "mechanics",
      svg: mech(`<rect x="33" y="28" width="34" height="46" rx="7" fill="#fef08a" stroke="#ca8a04" stroke-width="3"/><rect x="40" y="20" width="20" height="8" rx="2" fill="#334155"/><path d="M50 38 C43 48 43 57 50 57 C57 57 57 48 50 38 Z" fill="#dc2626"/>`),
      ar: "ما الدور الفيزيائي لسائل المكابح (زيت الفرامل)؟",
      en: "What is the role of brake fluid?",
      options_ar: ["تليين المقاعد", "تنظيف الأسطوانات", "نقل الضغط الهيدروليكي من الدواسة إلى الكليبرات/الأسطوانات", "تبريد المكيّف"],
      options_en: ["Lubricating seats", "Cleaning cylinders", "Transmitting hydraulic pressure from pedal to calipers/cylinders", "Cooling the A/C"],
      ans: 2
    },
    {
      id: 74, category: "mechanics",
      svg: mech(`<rect x="26" y="28" width="48" height="32" rx="6" fill="#2563eb"/><rect x="34" y="60" width="8" height="16" fill="#94a3b8"/><rect x="58" y="60" width="8" height="16" fill="#94a3b8"/><path d="M38 44 H45 Q50 36 55 44 H62" fill="none" stroke="#fff" stroke-width="3.5"/>`),
      ar: "ما وظيفة الفيوزات (الصمامات الكهربائية) داخل السيارة؟",
      en: "What is the function of automotive fuses?",
      options_ar: ["رفع سرعة المحرك", "حماية الدوائر الكهربائية بالانصهار عند زيادة التيار أو حدوث قصر", "شحن البطارية", "تثبيت الأبواب"],
      options_en: ["Boosting engine speed", "Protecting electrical circuits from overload or short circuit", "Charging the battery", "Locking doors"],
      ans: 1
    },
    {
      id: 75, category: "mechanics",
      svg: mech(`<circle cx="50" cy="50" r="24" fill="#cbd5e1" stroke="#334155" stroke-width="4"/><line x1="50" y1="22" x2="50" y2="78" stroke="#dc2626" stroke-width="6"/><rect x="37" y="45" width="26" height="10" rx="3" fill="#475569"/>`),
      ar: "ما هي الوظيفة الأساسية للثرموستات في نظام التبريد؟",
      en: "What is the main job of the cooling system thermostat?",
      options_ar: ["منع انغلاق الفرامل", "زيادة ضغط الوقود", "فتح النوافذ تلقائياً", "تنظيم مرور سائل التبريد بين المحرك والرادياتير للحفاظ على الحرارة المثالية"],
      options_en: ["Preventing brake lockup", "Increasing fuel pressure", "Opening windows", "Regulating coolant flow between engine and radiator for optimal temp"],
      ans: 3
    },
    {
      id: 76, category: "mechanics",
      svg: dash("#111827", `<path d="M50 30 Q74 30 74 50 Q74 70 50 70 Z" fill="none" stroke="#38bdf8" stroke-width="5"/><line x1="22" y1="34" x2="43" y2="34" stroke="#38bdf8" stroke-width="4.5" stroke-linecap="round"/><line x1="22" y1="50" x2="43" y2="50" stroke="#38bdf8" stroke-width="4.5" stroke-linecap="round"/><line x1="22" y1="66" x2="43" y2="66" stroke="#38bdf8" stroke-width="4.5" stroke-linecap="round"/>`),
      ar: "متى يُمنع استخدام الضوء العالي الأزرق الظاهر بالتابلو؟",
      en: "When must you avoid using the blue high-beam headlights?",
      options_ar: ["عند وجود مركبة مقابلة أو السير خلف مركبة أخرى حتى لا تُبهر السائق", "في الطرق الجبلية المظلمة الخالية", "خارج المدن بلا إنارة", "أثناء الفحص الدوري"],
      options_en: ["When facing oncoming traffic or following another car to avoid dazzling", "On empty dark mountain roads", "On unlit highways", "During inspection"],
      ans: 0
    },
    {
      id: 77, category: "mechanics",
      svg: dash("#111827", `<path d="M52 32 Q74 32 74 50 Q74 68 52 68 Z" fill="none" stroke="#22c55e" stroke-width="4.5"/><line x1="24" y1="39" x2="45" y2="47" stroke="#22c55e" stroke-width="4"/><line x1="24" y1="53" x2="45" y2="61" stroke="#22c55e" stroke-width="4"/><path d="M35 30 Q30 48 35 66" fill="none" stroke="#22c55e" stroke-width="3.5"/>`),
      ar: "متى يُنصح بتشغيل مصابيح الضباب؟",
      en: "When should fog lights be switched on?",
      options_ar: ["في الظهيرة المشمسة", "عند انعدام الرؤية بسبب الضباب الكثيف أو المطر الغزير ثم إطفاؤها عند تحسنها", "كبديل دائم عن الأضواء العادية ليلاً", "داخل مواقف السيارات المغلقة فقط"],
      options_en: ["In bright sunny noon", "In dense fog or heavy rain with poor visibility, then off when clear", "Always instead of normal headlights", "Only inside garages"],
      ans: 1
    },
    {
      id: 78, category: "mechanics",
      svg: dash("#111827", `<circle cx="48" cy="30" r="8" fill="#ef4444"/><path d="M34 45 Q48 40 62 45 L66 74 H30 Z" fill="#ef4444"/><line x1="32" y1="68" x2="64" y2="43" stroke="#111827" stroke-width="6"/>`),
      ar: "ما الدور الرئيسي لحزام الأمان الذي تُذكّرك به هذه اللمبة الحمراء؟",
      en: "What is the main safety role of the seatbelt?",
      options_ar: ["تقليل صرف الوقود", "رفع ضغط الوسادة الهوائية فقط", "تثبيت الراكب ومنع ارتطامه أو قذفه عند التوقف المفاجئ أو الحادث", "تحسين الرؤية الخلفية"],
      options_en: ["Saving fuel", "Only inflating airbags", "Restraining occupants to prevent ejection or impact in a crash", "Improving rear visibility"],
      ans: 2
    },
    {
      id: 79, category: "mechanics",
      svg: dash("#111827", `<rect x="30" y="26" width="32" height="48" rx="4" fill="#f59e0b"/><rect x="36" y="32" width="20" height="14" rx="2" fill="#111827"/><path d="M62 36 H70 V60 Q70 67 65 67 Q62 67 62 60" fill="none" stroke="#f59e0b" stroke-width="4.5"/>`),
      ar: "ما الضرر الميكانيكي من تكرار القيادة على الحد الأدنى عند إضاءة لمبة الوقود؟",
      en: "What mechanical risk comes from repeatedly driving with very low fuel?",
      options_ar: ["ارتفاع ضغط الإطارات", "زيادة عزم المحرك", "تبريد المحرك بسرعة", "سخونة مضخة الوقود واحتمال سحب رواسب قاع الخزان"],
      options_en: ["High tire pressure", "More engine torque", "Fast engine cooling", "Fuel pump overheating and sucking tank-bottom sediment"],
      ans: 3
    },
    {
      id: 80, category: "mechanics",
      svg: dash("#111827", `<rect x="36" y="28" width="28" height="18" rx="4" fill="#f59e0b"/><path d="M35 52 Q52 60 35 72 M65 52 Q48 60 65 72" fill="none" stroke="#f59e0b" stroke-width="4.5"/>`),
      ar: "ما وظيفة نظام الثبات الإلكتروني (ESC / ESP) المرتبط بهذا الرمز؟",
      en: "What does the Electronic Stability Control (ESC/ESP) system do?",
      options_ar: ["كبح عجلات محددة أو خفض العزم تلقائياً لمنع الانزلاق وفقدان السيطرة", "إغلاق المكيّف في الصعود", "تغيير لون لوحة العدادات", "فتح الصندوق الخلفي تلقائياً"],
      options_en: ["Selectively brakes wheels or cuts power to prevent skidding", "Turns off A/C uphill", "Changes dashboard color", "Opens trunk automatically"],
      ans: 0
    },
    {
      id: 81, category: "mechanics",
      svg: mech(`<circle cx="50" cy="50" r="24" fill="#475569"/><path d="M50 50 L50 30 M50 50 L68 58 M50 50 L32 58 M50 50 L62 34 M50 50 L38 34" stroke="#38bdf8" stroke-width="6" stroke-linecap="round"/><circle cx="50" cy="50" r="6" fill="#e2e8f0"/>`),
      ar: "ما هي وظيفة مضخة الماء في دورة تبريد المحرك؟",
      en: "What is the role of the engine water pump?",
      options_ar: ["ضخ زيت الفرامل", "تدوير سائل التبريد باستمرار بين المحرك والرادياتير", "ضخ البنزين للبخاخات", "توليد شرارة البواجي"],
      options_en: ["Pumping brake fluid", "Circulating coolant continuously between engine and radiator", "Pumping fuel", "Generating spark"],
      ans: 1
    },
    {
      id: 82, category: "mechanics",
      svg: mech(`<circle cx="50" cy="50" r="28" fill="none" stroke="#334155" stroke-width="5"/><ellipse cx="50" cy="34" rx="7" ry="13" fill="#0f172a"/><ellipse cx="64" cy="58" rx="7" ry="13" transform="rotate(120 64 58)" fill="#0f172a"/><ellipse cx="36" cy="58" rx="7" ry="13" transform="rotate(240 36 58)" fill="#0f172a"/><circle cx="50" cy="50" r="6" fill="#64748b"/>`),
      ar: "ما أهمية مروحة الرادياتير الكهربائية خاصةً أثناء الوقوف في الازدحام؟",
      en: "Why is the electric radiator fan vital in stop-and-go traffic?",
      options_ar: ["لرفع صوت المحرك", "لتدفئة البطارية", "لسحب الهواء عبر الرادياتير وتبريد السائل عند غياب تيار الهواء الطبيعي", "لتشغيل أضواء الطوارئ"],
      options_en: ["Making engine louder", "Heating battery", "Pulling air through the radiator when moving slowly or stopped", "Powering hazard lights"],
      ans: 2
    },
    {
      id: 83, category: "mechanics",
      svg: mech(`<rect x="20" y="32" width="60" height="36" rx="5" fill="#e0f2fe" stroke="#0284c7" stroke-width="4"/><line x1="28" y1="32" x2="28" y2="68" stroke="#0284c7" stroke-width="3"/><line x1="38" y1="32" x2="38" y2="68" stroke="#0284c7" stroke-width="3"/><line x1="48" y1="32" x2="48" y2="68" stroke="#0284c7" stroke-width="3"/><line x1="58" y1="32" x2="58" y2="68" stroke="#0284c7" stroke-width="3"/><line x1="68" y1="32" x2="68" y2="68" stroke="#0284c7" stroke-width="3"/>`),
      ar: "ما وظيفة فلتر المقصورة (فلتر المكيّف / الكابينة)؟",
      en: "What does the cabin (A/C) air filter do?",
      options_ar: ["تصفية زيت القير", "منع تآكل الإطارات", "زيادة ضغط الوقود", "تنقية الهواء الداخل لركاب السيارة من الغبار والروائح والحفاظ على قوة دفع المكيّف"],
      options_en: ["Filtering gearbox oil", "Preventing tire wear", "Boosting fuel pressure", "Filtering dust and pollen from cabin air and maintaining A/C airflow"],
      ans: 3
    },
    {
      id: 84, category: "mechanics",
      svg: mech(`<rect x="34" y="32" width="32" height="36" rx="6" fill="#64748b"/><rect x="44" y="18" width="12" height="14" fill="#334155"/><rect x="44" y="68" width="12" height="14" fill="#334155"/><path d="M50 41 C45 49 45 55 50 55 C55 55 55 49 50 41 Z" fill="#f59e0b"/>`),
      ar: "ما العَرَض الأبرز عند انسداد فلتر الوقود؟",
      en: "What is the most common symptom of a clogged fuel filter?",
      options_ar: ["ضعف السحب وتقطيع المحرك وصعوبة التشغيل", "زيادة شد فرامل اليد", "انخفاض مستوى ماء المسّاحات", "ثبات سرعة السيارة تلقائياً"],
      options_en: ["Hesitation, poor acceleration, and hard starting", "Tighter handbrake", "Low washer fluid", "Automatic cruise hold"],
      ans: 0
    },
    {
      id: 85, category: "mechanics",
      svg: mech(`<rect x="42" y="18" width="16" height="30" rx="3" fill="#334155"/><rect x="37" y="48" width="26" height="10" rx="2" fill="#dc2626"/><polygon points="46,58 54,58 50,66" fill="#334155"/><line x1="50" y1="68" x2="38" y2="82" stroke="#f59e0b" stroke-width="3"/><line x1="50" y1="68" x2="50" y2="84" stroke="#f59e0b" stroke-width="3"/><line x1="50" y1="68" x2="62" y2="82" stroke="#f59e0b" stroke-width="3"/>`),
      ar: "ما الدور الذي تؤديه البخاخات (حاقنات الوقود)؟",
      en: "What is the role of fuel injectors?",
      options_ar: ["تصفية غازات العادم", "رشّ الوقود بدقة على شكل رذاذ داخل المحرك حسب أوامر وحدة التحكم", "تزييت الأقراص", "تشغيل مروحة التبريد"],
      options_en: ["Filtering exhaust", "Spraying atomized fuel precisely as commanded by the ECU", "Lubricating rotors", "Running cooling fan"],
      ans: 1
    },
    {
      id: 86, category: "mechanics",
      svg: mech(`<rect x="22" y="38" width="44" height="28" rx="6" fill="#1e293b"/><rect x="66" y="44" width="14" height="16" rx="2" fill="#64748b"/><rect x="34" y="28" width="22" height="10" rx="3" fill="#475569"/>`),
      ar: "ما وظيفة بادئ الحركة (السلف / Starter Motor)؟",
      en: "What does the starter motor do?",
      options_ar: ["شحن البطارية طوال الرحلة", "تحويل حرارة المحرك لكهرباء", "تدوير المحرك كهربائياً لحظة تشغيل المفتاح حتى يبدأ بالعمل ذاتياً", "تشغيل نظام الفرامل"],
      options_en: ["Charging the battery", "Converting heat to power", "Cranking the engine briefly to start combustion", "Operating brakes"],
      ans: 2
    },
    {
      id: 87, category: "mechanics",
      svg: mech(`<circle cx="32" cy="36" r="10" fill="none" stroke="#334155" stroke-width="5"/><circle cx="68" cy="38" r="12" fill="none" stroke="#334155" stroke-width="5"/><circle cx="50" cy="68" r="11" fill="none" stroke="#334155" stroke-width="5"/><path d="M23 33 L78 33 L58 76 L41 75 Z" fill="none" stroke="#dc2626" stroke-width="4" stroke-dasharray="6 4"/>`),
      ar: "ماذا يحدث غالباً إذا انقطع سير الملحقات الخارجي (سير المكينة/القشاط) أثناء السير؟",
      en: "What typically happens if the serpentine/accessory belt snaps while driving?",
      options_ar: ["تنطفئ الإطارات", "يزداد تبريد المحرك", "يتعطل حزام الأمان", "يتوقف الدينامو عن الشحن وقد تتوقف مضخة الماء والمكيّف ومعزز المقود"],
      options_en: ["Tires lock", "Cooling improves", "Seatbelt fails", "Alternator stops charging and water pump, A/C, or power steering may fail"],
      ans: 3
    },
    {
      id: 88, category: "mechanics",
      svg: mech(`<circle cx="50" cy="50" r="28" fill="#475569" stroke="#1e293b" stroke-width="4"/><circle cx="50" cy="50" r="12" fill="#94a3b8"/><rect x="44" y="25" width="12" height="10" rx="2" fill="#f59e0b"/><rect x="44" y="65" width="12" height="10" rx="2" fill="#f59e0b"/>`),
      ar: "ما وظيفة القابض (الكلتش / الدبرياج) في السيارة ذات القير العادي؟",
      en: "What is the function of the clutch in a manual transmission vehicle?",
      options_ar: ["فصل ووصل الحركة بين المحرك وعلبة السرعات لتبديل الغيارات والتوقف بأمان", "تبريد أقراص المكابح", "توليد شرارة البواجي", "التحكم بزاوية الإطارات"],
      options_en: ["Connecting/disconnecting engine and gearbox for gear changes and stops", "Cooling brake discs", "Creating spark", "Adjusting wheel angle"],
      ans: 0
    },
    {
      id: 89, category: "mechanics",
      svg: mech(`<line x1="50" y1="18" x2="50" y2="42" stroke="#334155" stroke-width="8"/><circle cx="50" cy="50" r="16" fill="#475569" stroke="#0f172a" stroke-width="4"/><line x1="16" y1="50" x2="34" y2="50" stroke="#334155" stroke-width="8"/><line x1="66" y1="50" x2="84" y2="50" stroke="#334155" stroke-width="8"/>`),
      ar: "ما أهمية الدفرنس (موزّع الحركة / الكورونا) عند المنعطفات؟",
      en: "Why is the differential gear needed when turning corners?",
      options_ar: ["لإيقاف العجلتين معاً دائماً", "للسماح للعجلة الخارجية بالدوران أسرع من الداخلية بسلاسة", "لزيادة ارتفاع السيارة", "لتقليل ضوء المصابيح"],
      options_en: ["Locking wheels equally always", "Allowing the outer wheel to rotate faster than the inner wheel", "Raising ride height", "Dimming headlights"],
      ans: 1
    },
    {
      id: 90, category: "mechanics",
      svg: mech(`<path d="M26 52 A24 24 0 1 1 74 52 Q50 78 26 52 Z" fill="#1e293b"/><circle cx="50" cy="48" r="11" fill="#94a3b8"/><line x1="20" y1="70" x2="80" y2="70" stroke="#dc2626" stroke-width="4"/>`),
      ar: "ما النتيجة المتوقعة عند نفخ الإطارات بضغط أعلى بكثير من الموصى به؟",
      en: "What happens when tires are heavily over-inflated?",
      options_ar: ["زيادة نعومة القيادة", "تآكل أطراف الإطار فقط", "تآكل أسرع في وسط الإطار وقساوة في القيادة وضعف التماسك", "تحسّن الكبح على الجليد"],
      options_en: ["Softer ride", "Edge wear only", "Faster center-tread wear, harsher ride, and reduced grip", "Better ice braking"],
      ans: 2
    },
    {
      id: 91, category: "mechanics",
      svg: mech(`<circle cx="50" cy="50" r="24" fill="none" stroke="#1e293b" stroke-width="8"/><circle cx="50" cy="50" r="12" fill="#94a3b8"/><rect x="44" y="18" width="12" height="7" rx="2" fill="#dc2626"/>`),
      ar: "إذا لاحظت اهتزازاً في المقود على سرعات متوسطة/عالية (مثل 80–120 كم/س)، فما السبب الشائع؟",
      en: "Steering wheel vibration at highway speeds (80–120 km/h) most commonly signals:",
      options_ar: ["انطفاء مصباح الضباب", "انسداد فلتر المكيّف", "انخفاض ماء البطارية", "حاجة العجلات إلى ترصيص / موازنة وزن (Wheel Balancing)"],
      options_en: ["Fog light out", "Dirty cabin filter", "Low battery water", "Unbalanced wheels requiring balancing"],
      ans: 3
    },
    {
      id: 92, category: "mechanics",
      svg: mech(`<line x1="14" y1="50" x2="28" y2="50" stroke="#475569" stroke-width="8"/><ellipse cx="50" cy="50" rx="22" ry="15" fill="#64748b" stroke="#334155" stroke-width="3"/><line x1="72" y1="50" x2="86" y2="50" stroke="#475569" stroke-width="8"/><line x1="40" y1="40" x2="40" y2="60" stroke="#e2e8f0" stroke-width="2"/><line x1="50" y1="38" x2="50" y2="62" stroke="#e2e8f0" stroke-width="2"/><line x1="60" y1="40" x2="60" y2="60" stroke="#e2e8f0" stroke-width="2"/>`),
      ar: "ما وظيفة المحوّل الحفّاز (علبة البيئة / الكتلايزر)؟",
      en: "What is the role of the catalytic converter?",
      options_ar: ["تحويل الغازات السامة في العادم إلى انبعاثات أقل ضرراً", "زيادة سرعة الإطارات", "تقوية الإضاءة الأمامية", "تخزين زيت المحرك"],
      options_en: ["Converting harmful exhaust gases into less toxic emissions", "Increasing tire speed", "Boosting headlights", "Storing engine oil"],
      ans: 0
    },
    {
      id: 93, category: "mechanics",
      svg: mech(`<rect x="18" y="47" width="38" height="16" rx="3" fill="#475569"/><circle cx="65" cy="48" r="11" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/><circle cx="77" cy="40" r="9" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>`),
      ar: "ماذا يشير عادةً خروج دخان أبيض كثيف مستمر من العادم حتى بعد دفء المحرك؟",
      en: "What does thick continuous white exhaust smoke (even when warm) usually indicate?",
      options_ar: ["حالة مثالية للتكييف", "تسرّب سائل تبريد إلى غرفة الاحتراق (مثل تلف جوان الكولاس)", "إطارات جديدة", "انخفاض مستوى سائل الزجاج"],
      options_en: ["Healthy A/C", "Coolant leaking into combustion chamber (e.g., blown head gasket)", "New tires", "Low washer fluid"],
      ans: 1
    },
    {
      id: 94, category: "mechanics",
      svg: mech(`<rect x="18" y="47" width="38" height="16" rx="3" fill="#475569"/><circle cx="65" cy="48" r="10" fill="#1e293b"/><circle cx="77" cy="40" r="8" fill="#334155"/>`),
      ar: "على ماذا يدل خروج دخان أسود كثيف من عادم محرك البنزين؟",
      en: "What does dense black exhaust smoke from a petrol engine usually mean?",
      options_ar: ["نقص سائل المكابح", "زيادة هواء الإطارات", "احتراق غير كامل بسبب زيادة نسبة الوقود (خليط غني) أو اتساخ فلتر الهواء", "انقطاع سير التوقيت"],
      options_en: ["Low brake fluid", "Over-inflated tires", "Rich fuel mixture / incomplete combustion or dirty air filter", "Broken timing belt"],
      ans: 2
    },
    {
      id: 95, category: "mechanics",
      svg: mech(`<circle cx="50" cy="50" r="26" fill="none" stroke="#1e293b" stroke-width="7"/><circle cx="50" cy="50" r="7" fill="#334155"/><line x1="25" y1="50" x2="75" y2="50" stroke="#1e293b" stroke-width="5"/><line x1="50" y1="50" x2="50" y2="75" stroke="#1e293b" stroke-width="5"/>`),
      ar: "ماذا يحدث إذا تعطّل نظام تعزيز المقود (الباور ستيرنغ) أثناء القيادة؟",
      en: "What happens if power steering assistance fails while driving?",
      options_ar: ["يتوقف المحرك فوراً", "تنغلق الفرامل", "ينفصل عمود المقود كلياً", "يصبح لفّ المقود ثقيلاً جداً خاصةً بالسرعات المنخفضة لكن يبقى التوجيه ممكناً"],
      options_en: ["Engine shuts off", "Brakes lock", "Steering disconnects", "Steering feels very heavy at low speeds but remains controllable"],
      ans: 3
    },
    {
      id: 96, category: "mechanics",
      svg: mech(`<line x1="12" y1="50" x2="26" y2="50" stroke="#475569" stroke-width="7"/><rect x="26" y="34" width="46" height="32" rx="10" fill="#94a3b8" stroke="#334155" stroke-width="3"/><line x1="72" y1="50" x2="88" y2="50" stroke="#475569" stroke-width="7"/>`),
      ar: "ما الوظيفة الأساسية لكاتم الصوت (الدبّة الخلفية للعادم / Muffler)؟",
      en: "What is the main purpose of the exhaust muffler?",
      options_ar: ["تخفيض ضجيج غازات العادم وتصريفها بعيداً عن المقصورة", "رفع جهد الدينامو", "زيادة حرارة المحرك", "تقليل عرض الإطارات"],
      options_en: ["Reducing exhaust noise and routing gases safely away from cabin", "Boosting alternator voltage", "Heating engine", "Narrowing tires"],
      ans: 0
    },
    {
      id: 97, category: "mechanics",
      svg: mech(`<rect x="30" y="28" width="40" height="34" rx="4" fill="#64748b"/><line x1="30" y1="35" x2="70" y2="35" stroke="#f59e0b" stroke-width="3"/><line x1="30" y1="42" x2="70" y2="42" stroke="#f59e0b" stroke-width="3"/><rect x="46" y="62" width="8" height="20" fill="#334155"/>`),
      ar: "ما دور حلقات المكبس (السگمنتات) داخل الأسطوانة؟",
      en: "What is the function of piston rings inside a cylinder?",
      options_ar: ["تشغيل النوافذ الكهربائية", "إحكام إغلاق غرفة الاحتراق ومنع تسرّب الضغط والزيت", "تصفية ماء المكيّف", "ربط العجلات بالمحور"],
      options_en: ["Powering windows", "Sealing combustion pressure and controlling oil on cylinder walls", "Filtering A/C water", "Attaching wheels"],
      ans: 1
    },
    {
      id: 98, category: "mechanics",
      svg: mech(`<path d="M30 62 Q38 30 46 62 Q54 30 62 62 Q68 38 74 62" fill="none" stroke="#f59e0b" stroke-width="5" stroke-linecap="round"/><rect x="24" y="65" width="52" height="8" rx="3" fill="#475569"/>`),
      ar: "ما وظيفة شمعات التسخين (Glow Plugs) في محركات الديزل؟",
      en: "What is the job of glow plugs in a diesel engine?",
      options_ar: ["تبريد الوقود", "رفع ضغط الهواء داخل المقصورة", "تسخين غرفة الاحتراق لتسهيل بدء تشغيل المحرك خاصةً بالطقس البارد", "توليد شرارة دائمة مثل البنزين"],
      options_en: ["Cooling fuel", "Pressurizing cabin air", "Pre-heating combustion chambers for easier cold starts", "Sparking continuously like petrol"],
      ans: 2
    },
    {
      id: 99, category: "mechanics",
      svg: mech(`<circle cx="38" cy="52" r="18" fill="#475569" stroke="#1e293b" stroke-width="3"/><circle cx="66" cy="48" r="16" fill="#0284c7" stroke="#0c4a6e" stroke-width="3"/><line x1="38" y1="52" x2="66" y2="48" stroke="#e2e8f0" stroke-width="5"/>`),
      ar: "ما الفائدة الرئيسية للشاحن التوربيني (التيربو / Turbocharger)؟",
      en: "What is the main benefit of a turbocharger?",
      options_ar: ["إلغاء الحاجة لزيت المحرك", "تقليل عدد الإطارات", "منع اشتعال الوقود", "ضغط كمية أكبر من الهواء داخل المحرك لرفع القدرة باستخدام طاقة العادم"],
      options_en: ["Eliminating engine oil", "Reducing tire count", "Preventing fuel burn", "Forcing more air into cylinders via exhaust energy to boost power"],
      ans: 3
    },
    {
      id: 100, category: "mechanics",
      svg: mech(`<circle cx="50" cy="50" r="28" fill="#1e293b"/><circle cx="50" cy="50" r="15" fill="#cbd5e1"/><text x="50" y="54" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="900" font-family="Arial">DOT</text>`),
      ar: "لماذا يجب تبديل الإطار المتقدم بالعمر أو المتشقّق حتى لو كانت نقشته عميقة؟",
      en: "Why should an aged or cracked tire be replaced even with good tread depth?",
      options_ar: ["لأن المطاط يتصلّب ويفقد مرونته وتماسكه مع الزمن والحرارة ما يرفع خطر الانفجار", "لأن لونه يتغير للرمادي", "لأنه يزيد سعة المحرك", "لأن البطارية تفرغ بسرعة"],
      options_en: ["Rubber hardens and cracks with age/heat, losing grip and risking blowout", "Color turns grey", "Increases engine size", "Drains battery fast"],
      ans: 0
    }
  ];
})();