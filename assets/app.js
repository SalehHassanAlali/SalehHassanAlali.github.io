/* ==========================================================================
   بوابة المعلم صالح العلي التعليمية — المنطق التفاعلي المحصّن أمنياً وتربوياً
   - 33 قائمة تشغيل حقيقية مدمجة بمشغل صفي داخلي (youtube-nocookie.com)
   - بحث عربي ذكي مع تطبيع الهمزات والتشكيل والأرقام الهندية
   - صفر حقن innerHTML غير معقم (DOM API آمن بالكامل متوافق مع CSP صارم)
   ========================================================================== */
(function () {
  'use strict';

  var SVG_NS = 'http://www.w3.org/2000/svg';

  /* مسارات الأيقونات المتجهة المحلية (صفر تبعيات خارجية) */
  var ICON_PATHS = {
    play: [['polygon', { points: '6 3 20 12 6 21 6 3' }]],
    youtube: [
      ['rect', { x: '2', y: '5', width: '20', height: '14', rx: '4' }],
      ['polygon', { points: '10 9 15 12 10 15 10 9' }]
    ],
    external: [
      ['path', { d: 'M15 3h6v6' }],
      ['path', { d: 'M10 14 21 3' }],
      ['path', { d: 'M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6' }]
    ],
    star: [['polygon', { points: '12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2' }]],
    swap: [
      ['path', { d: 'm16 3 4 4-4 4' }],
      ['path', { d: 'M20 7H4' }],
      ['path', { d: 'm8 21-4-4 4-4' }],
      ['path', { d: 'M4 17h16' }]
    ],
    calculator: [
      ['rect', { x: '4', y: '2', width: '16', height: '20', rx: '2' }],
      ['line', { x1: '8', y1: '6', x2: '16', y2: '6' }],
      ['line', { x1: '8', y1: '11', x2: '8.01', y2: '11' }],
      ['line', { x1: '12', y1: '11', x2: '12.01', y2: '11' }],
      ['line', { x1: '16', y1: '11', x2: '16.01', y2: '11' }],
      ['line', { x1: '8', y1: '15', x2: '8.01', y2: '15' }],
      ['line', { x1: '12', y1: '15', x2: '12.01', y2: '15' }],
      ['line', { x1: '16', y1: '15', x2: '16.01', y2: '15' }]
    ],
    book: [
      ['path', { d: 'M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20' }]
    ],
    globe: [
      ['circle', { cx: '12', cy: '12', r: '10' }],
      ['path', { d: 'M2 12h20' }],
      ['path', { d: 'M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z' }]
    ],
    compass: [
      ['circle', { cx: '12', cy: '12', r: '10' }],
      ['polygon', { points: '16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76' }]
    ],
    flask: [
      ['path', { d: 'M10 2v7.31l-4.88 8.3A2 2 0 0 0 6.85 21h10.3a2 2 0 0 0 1.73-3.39L14 9.31V2' }],
      ['path', { d: 'M8.5 2h7' }],
      ['path', { d: 'M7 16h10' }]
    ],
    languages: [
      ['path', { d: 'm5 8 6 6' }],
      ['path', { d: 'm4 14 6-6 2-3' }],
      ['path', { d: 'M2 5h12' }],
      ['path', { d: 'M7 2h1' }],
      ['path', { d: 'm22 22-5-10-5 10' }],
      ['path', { d: 'M14 18h6' }]
    ],
    headphones: [
      ['path', { d: 'M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3' }]
    ],
    smartphone: [
      ['rect', { x: '6', y: '2', width: '12', height: '20', rx: '2' }],
      ['path', { d: 'M12 18h.01' }]
    ],
    sparkles: [
      ['path', { d: 'm12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z' }]
    ],
    landmark: [
      ['line', { x1: '3', y1: '22', x2: '21', y2: '22' }],
      ['line', { x1: '6', y1: '18', x2: '6', y2: '11' }],
      ['line', { x1: '10', y1: '18', x2: '10', y2: '11' }],
      ['line', { x1: '14', y1: '18', x2: '14', y2: '11' }],
      ['line', { x1: '18', y1: '18', x2: '18', y2: '11' }],
      ['polygon', { points: '12 2 20 7 4 7 12 2' }]
    ],
    palette: [
      ['circle', { cx: '13.5', cy: '6.5', r: '.5' }],
      ['circle', { cx: '17.5', cy: '10.5', r: '.5' }],
      ['circle', { cx: '8.5', cy: '7.5', r: '.5' }],
      ['circle', { cx: '6.5', cy: '12.5', r: '.5' }],
      ['path', { d: 'M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.68-.75 1.68-1.68 0-.43-.17-.83-.44-1.13-.29-.29-.44-.68-.44-1.13a1.68 1.68 0 0 1 1.68-1.68H16.5A5.5 5.5 0 0 0 22 10.9C22 5.98 17.5 2 12 2Z' }]
    ],
    music: [
      ['path', { d: 'M9 18V5l12-2v13' }],
      ['circle', { cx: '6', cy: '18', r: '3' }],
      ['circle', { cx: '18', cy: '16', r: '3' }]
    ],
    cpu: [
      ['rect', { x: '4', y: '4', width: '16', height: '16', rx: '2' }],
      ['rect', { x: '9', y: '9', width: '6', height: '6' }],
      ['path', { d: 'M15 2v2M9 2v2M15 20v2M9 20v2M2 15h2M2 9h2M20 15h2M20 9h2' }]
    ],
    check: [
      ['path', { d: 'M20 6 9 17l-5-5' }]
    ],
    chevronLeft: [
      ['path', { d: 'm15 18-6-6 6-6' }]
    ]
  };

  function createIcon(name, sizeClass, fillCurrent) {
    var svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', fillCurrent ? 'currentColor' : 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('class', sizeClass || 'icon-sm');

    var shapes = ICON_PATHS[name] || ICON_PATHS.book;
    for (var i = 0; i < shapes.length; i++) {
      var shape = document.createElementNS(SVG_NS, shapes[i][0]);
      var attrs = shapes[i][1];
      for (var k in attrs) {
        if (Object.prototype.hasOwnProperty.call(attrs, k)) {
          shape.setAttribute(k, attrs[k]);
        }
      }
      svg.appendChild(shape);
    }
    return svg;
  }

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      for (var k in attrs) {
        if (!Object.prototype.hasOwnProperty.call(attrs, k) || attrs[k] === null || attrs[k] === undefined) continue;
        if (k === 'className') node.className = attrs[k];
        else if (k === 'text') node.textContent = attrs[k];
        else node.setAttribute(k, String(attrs[k]));
      }
    }
    if (children && children.length) {
      for (var i = 0; i < children.length; i++) {
        if (children[i]) node.appendChild(children[i]);
      }
    }
    return node;
  }

  /* التحقق الصارم من معرف قائمة يوتيوب لمنع أي حقن في روابط الإطارات المدمجة */
  function isValidListId(listId) {
    return typeof listId === 'string' && /^[A-Za-z0-9_-]{10,45}$/.test(listId);
  }

  function getEmbedUrl(listId) {
    if (!isValidListId(listId)) return 'about:blank';
    return 'https://www.youtube-nocookie.com/embed/videoseries?list=' + encodeURIComponent(listId) + '&rel=0';
  }

  function getYoutubePlaylistUrl(listId) {
    if (!isValidListId(listId)) return 'https://www.youtube.com/@SalehHassanAlali/playlists';
    return 'https://www.youtube.com/playlist?list=' + encodeURIComponent(listId);
  }

  /* تطبيع النصوص العربية والأرقام الهندية لتحسين البحث المدرسي */
  var ARABIC_DIGITS = '٠١٢٣٤٥٦٧٨٩';
  function normalizeArabic(str) {
    if (!str) return '';
    var out = String(str).toLowerCase();
    for (var i = 0; i < 10; i++) {
      out = out.split(ARABIC_DIGITS.charAt(i)).join(String(i));
    }
    return out
      .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
      .replace(/[أإآٱ]/g, 'ا')
      .replace(/ة/g, 'ه')
      .replace(/ى/g, 'ي')
      .replace(/ؤ/g, 'و')
      .replace(/ئ/g, 'ي')
      .replace(/\s+/g, ' ')
      .trim();
  }

  /* ========================================================================
     الكتالوج الكامل الموثق لقوائم التشغيل الـ 33
     ======================================================================== */
  var PLAYLISTS = [
    /* --- المرحلة الابتدائية (16 سلسلة) --- */
    {
      id: 'math-g1',
      listId: 'PLfEMfPpF3yJA',
      title: 'مقرر الرياضيات (ج1 وج2) — الصف الأول الابتدائي',
      stage: 'primary',
      stageLabel: 'الابتدائية',
      grade: 'g1',
      gradeLabel: 'الأول الابتدائي',
      format: 'lessons',
      formatLabel: 'شروح منهجية',
      isVertical: false,
      count: 97,
      metric: '97 درساً',
      desc: 'سلسلة تأسيسية شاملة ومبسطة لكامل دروس الرياضيات للصف الأول الابتدائي بالجزأين الأول والثاني مع أمثلة وتحديات.',
      keywords: 'رياضيات اول ابتدائي تاسيس اعداد جمع طرح اشكال 1',
      icon: 'calculator',
      accent: 'emerald'
    },
    {
      id: 'lughati-g1',
      listId: 'PLc7kHR3tOm5k',
      title: 'مقرر لغتي — الصف الأول الابتدائي',
      stage: 'primary',
      stageLabel: 'الابتدائية',
      grade: 'g1',
      gradeLabel: 'الأول الابتدائي',
      format: 'lessons',
      formatLabel: 'شروح منهجية',
      isVertical: false,
      count: 32,
      metric: '32 درساً',
      desc: 'تأسيس القراءة والحروف الهجائية والمهارات اللغوية لطلاب الصف الأول الابتدائي بأسلوب قصصي محبب.',
      keywords: 'لغتي حروف قراءه عربي اول ابتدائي 1',
      icon: 'book',
      accent: 'ochre',
      twinId: 'anasheed-g1',
      twinLabel: 'أناشيد وقصائد الصف الأول'
    },
    {
      id: 'sci-g1-h',
      listId: 'PLK9XeyN8wsK0',
      title: 'شروح العلوم (الجزء الأول) — الأول الابتدائي • نسخة أفقية',
      stage: 'primary',
      stageLabel: 'الابتدائية',
      grade: 'g1',
      gradeLabel: 'الأول الابتدائي',
      format: 'lessons',
      formatLabel: 'شروح أفقية 16:9',
      isVertical: false,
      count: 28,
      metric: '28 درساً',
      desc: 'شرح مصور كامل لمقرر العلوم (المخلوقات الحية، النباتات، الحيوانات ومواطنها) بالعرض الأفقي المناسب للشاشات.',
      keywords: 'علوم اول ابتدائي نباتات حيوانات افقيه 1',
      icon: 'flask',
      accent: 'emerald',
      twinId: 'sci-g1-v',
      twinLabel: 'التبديل للنسخة العمودية (9:16)'
    },
    {
      id: 'sci-g1-v',
      listId: 'PLDjV6MsstjTM',
      title: 'شروح العلوم (الجزء الأول) — الأول الابتدائي • نسخة عمودية',
      stage: 'primary',
      stageLabel: 'الابتدائية',
      grade: 'g1',
      gradeLabel: 'الأول الابتدائي',
      format: 'vertical',
      formatLabel: 'نسخة الجوال 9:16',
      isVertical: true,
      count: 28,
      metric: '28 مقطعاً',
      desc: 'نفس المحتوى المنهجي لمقرر العلوم للصف الأول الابتدائي مصمم خصيصاً للمشاهدة العمودية المريحة عبر الهاتف.',
      keywords: 'علوم اول ابتدائي عموديه جوال ريلز 1',
      icon: 'smartphone',
      accent: 'ochre',
      twinId: 'sci-g1-h',
      twinLabel: 'التبديل للنسخة الأفقية (16:9)'
    },
    {
      id: 'wecan-g1',
      listId: 'PLMwteQTWy08k',
      title: 'اللغة الإنجليزية We Can 1 (الجزء الأول) — الأول الابتدائي',
      stage: 'primary',
      stageLabel: 'الابتدائية',
      grade: 'g1',
      gradeLabel: 'الأول الابتدائي',
      format: 'lessons',
      formatLabel: 'شروح منهجية',
      isVertical: false,
      count: 27,
      metric: '27 درساً',
      desc: 'تأسيس مفردات ومحادثات وصوتيات اللغة الإنجليزية لمقرر We Can 1 للصف الأول الابتدائي خطوة بخطوة.',
      keywords: 'انجليزي اول ابتدائي وي كان english we can 1',
      icon: 'languages',
      accent: 'emerald'
    },
    {
      id: 'islamic1-g1-h',
      listId: 'PLaPXVzoHrp3o',
      title: 'الدراسات الإسلامية (الجزء الأول) — الأول الابتدائي • أفقية',
      stage: 'primary',
      stageLabel: 'الابتدائية',
      grade: 'g1',
      gradeLabel: 'الأول الابتدائي',
      format: 'lessons',
      formatLabel: 'شروح أفقية 16:9',
      isVertical: false,
      count: 17,
      metric: '17 درساً',
      desc: 'شروح مبسطة لدروس التوحيد والفقه والسلوك في الجزء الأول للصف الأول الابتدائي مع أسئلة مراجعة ختامية.',
      keywords: 'دراسات اسلاميه توحيد فقه دين اول ابتدائي افقيه 1',
      icon: 'book',
      accent: 'emerald',
      twinId: 'islamic1-g1-v',
      twinLabel: 'التبديل للنسخة العمودية (9:16)'
    },
    {
      id: 'islamic1-g1-v',
      listId: 'PLcYVaY_kn7OY',
      title: 'الدراسات الإسلامية (الجزء الأول) — الأول الابتدائي • عمودية',
      stage: 'primary',
      stageLabel: 'الابتدائية',
      grade: 'g1',
      gradeLabel: 'الأول الابتدائي',
      format: 'vertical',
      formatLabel: 'نسخة الجوال 9:16',
      isVertical: true,
      count: 17,
      metric: '17 مقطعاً',
      desc: 'دروس الجزء الأول من مقرر الدراسات الإسلامية للصف الأول الابتدائي بتنسيق عمودي سريع ومناسب للجوال.',
      keywords: 'دراسات اسلاميه توحيد فقه اول ابتدائي عموديه جوال 1',
      icon: 'smartphone',
      accent: 'ochre',
      twinId: 'islamic1-g1-h',
      twinLabel: 'التبديل للنسخة الأفقية (16:9)'
    },
    {
      id: 'islamic2-g1-h',
      listId: 'PLXk3tBxE6ik8',
      title: 'الدراسات الإسلامية (الجزء الثاني) — الأول الابتدائي • أفقية',
      stage: 'primary',
      stageLabel: 'الابتدائية',
      grade: 'g1',
      gradeLabel: 'الأول الابتدائي',
      format: 'lessons',
      formatLabel: 'شروح أفقية 16:9',
      isVertical: false,
      count: 22,
      metric: '22 درساً',
      desc: 'استكمال دروس التوحيد والفقه والآداب الإسلامية (الجزء الثاني) للصف الأول الابتدائي بالعرض الأفقي الكامل.',
      keywords: 'دراسات اسلاميه جزء ثاني توحيد فقه اول ابتدائي افقيه 1',
      icon: 'book',
      accent: 'emerald',
      twinId: 'islamic2-g1-v',
      twinLabel: 'التبديل للنسخة العمودية (9:16)'
    },
    {
      id: 'islamic2-g1-v',
      listId: 'PLOUg1s8C76zQ',
      title: 'الدراسات الإسلامية (الجزء الثاني) — الأول الابتدائي • عمودية',
      stage: 'primary',
      stageLabel: 'الابتدائية',
      grade: 'g1',
      gradeLabel: 'الأول الابتدائي',
      format: 'vertical',
      formatLabel: 'نسخة الجوال 9:16',
      isVertical: true,
      count: 22,
      metric: '22 مقطعاً',
      desc: 'النسخة العمودية المخصصة للهواتف الذكية لدروس الدراسات الإسلامية (الجزء الثاني) للصف الأول الابتدائي.',
      keywords: 'دراسات اسلاميه جزء ثاني اول ابتدائي عموديه جوال 1',
      icon: 'smartphone',
      accent: 'ochre',
      twinId: 'islamic2-g1-h',
      twinLabel: 'التبديل للنسخة الأفقية (16:9)'
    },
    {
      id: 'anasheed-g1',
      listId: 'PLFvV48QyRzEY',
      title: 'أناشيد وقصائد الصف الأول الابتدائي',
      stage: 'primary',
      stageLabel: 'الابتدائية',
      grade: 'g1',
      gradeLabel: 'الأول الابتدائي',
      format: 'audio_tech',
      formatLabel: 'أناشيد منهجية',
      isVertical: false,
      count: 3,
      metric: '3 أناشيد',
      desc: 'أداء صوتي واضح وجميل لأناشيد وقصائد مقرر لغتي للصف الأول الابتدائي لتسهيل الحفظ والإلقاء الصفي.',
      keywords: 'اناشيد قصايد نشيد لغتي اول ابتدائي 1',
      icon: 'music',
      accent: 'terracotta',
      twinId: 'lughati-g1',
      twinLabel: 'الانتقال لدروس مقرر لغتي'
    },
    {
      id: 'ss-g4-lessons',
      listId: 'PLulrwYqncighMj_ZjIUeX6yJiRh8px50X',
      title: 'شروح دروس الدراسات الاجتماعية — الرابع الابتدائي',
      stage: 'primary',
      stageLabel: 'الابتدائية',
      grade: 'g4',
      gradeLabel: 'الرابع الابتدائي',
      format: 'lessons',
      formatLabel: 'شروح منهجية',
      isVertical: false,
      count: 33,
      metric: '33 درساً',
      desc: 'شروح تفصيلية مبسطة لوحدات ودروس كتاب الدراسات الاجتماعية للصف الرابع الابتدائي وفق المنهج المعتمد.',
      keywords: 'دراسات اجتماعيه اجتماعيات رابع ابتدائي شرح 4',
      icon: 'globe',
      accent: 'emerald',
      twinId: 'ss-g4-summaries',
      twinLabel: 'الانتقال إلى ملخصات الرابع (34)'
    },
    {
      id: 'ss-g4-summaries',
      listId: 'PLDEMaAvZghcI',
      title: 'ملخصات ومراجعات الدراسات الاجتماعية — الرابع الابتدائي',
      stage: 'primary',
      stageLabel: 'الابتدائية',
      grade: 'g4',
      gradeLabel: 'الرابع الابتدائي',
      format: 'summaries',
      formatLabel: 'ملخصات ومراجعة',
      isVertical: false,
      count: 34,
      metric: '34 ملخصاً',
      desc: 'ملخصات مرئية مركزة لمراجعة المفاهيم الأساسية في الدراسات الاجتماعية للصف الرابع الابتدائي قبل الاختبارات.',
      keywords: 'ملخصات مراجعه اجتماعيات رابع ابتدائي 4',
      icon: 'sparkles',
      accent: 'ochre',
      twinId: 'ss-g4-lessons',
      twinLabel: 'الانتقال إلى الشروحات الكاملة (33)'
    },
    {
      id: 'ss-g5-lessons',
      listId: 'PLulrwYqncigiEU1aDg6hWPknQGPn14Zmi',
      title: 'شروح مقرر الدراسات الاجتماعية — الخامس الابتدائي',
      stage: 'primary',
      stageLabel: 'الابتدائية',
      grade: 'g5',
      gradeLabel: 'الخامس الابتدائي',
      format: 'lessons',
      formatLabel: 'شروح منهجية',
      isVertical: false,
      count: 39,
      metric: '39 درساً',
      desc: 'تغطية منهجية شاملة لدروس الخلفاء الراشدين والتاريخ الإسلامي وجغرافية المملكة للصف الخامس الابتدائي.',
      keywords: 'دراسات اجتماعيه اجتماعيات خامس ابتدائي خلفاء 5',
      icon: 'globe',
      accent: 'emerald',
      twinId: 'ss-g5-summaries',
      twinLabel: 'الانتقال إلى ملخصات الخامس (31)'
    },
    {
      id: 'ss-g5-summaries',
      listId: 'PLaGmhalz8PYI',
      title: 'ملخصات مقرر الدراسات الاجتماعية — الخامس الابتدائي',
      stage: 'primary',
      stageLabel: 'الابتدائية',
      grade: 'g5',
      gradeLabel: 'الخامس الابتدائي',
      format: 'summaries',
      formatLabel: 'ملخصات ومراجعة',
      isVertical: false,
      count: 31,
      metric: '31 ملخصاً',
      desc: 'سلسلة ملخصات مركزة تثبت أهم التواريخ والمفاهيم الجغرافية والحضارية لطلاب الصف الخامس الابتدائي.',
      keywords: 'ملخصات مراجعه اجتماعيات خامس ابتدائي 5',
      icon: 'sparkles',
      accent: 'ochre',
      twinId: 'ss-g5-lessons',
      twinLabel: 'الانتقال إلى الشروحات الكاملة (39)'
    },
    {
      id: 'ss-g6-lessons',
      listId: 'PLulrwYqncigjNiGiVTM2S3QJE182cn9JI',
      title: 'شروح مقرر الدراسات الاجتماعية — السادس الابتدائي',
      stage: 'primary',
      stageLabel: 'الابتدائية',
      grade: 'g6',
      gradeLabel: 'السادس الابتدائي',
      format: 'lessons',
      formatLabel: 'شروح منهجية',
      isVertical: false,
      count: 14,
      metric: '14 درساً',
      desc: 'شروح دروس تاريخ الدولة السعودية ومشروع «خريطة وطني.. مستقبلي وانتمائي» لطلاب الصف السادس الابتدائي.',
      keywords: 'دراسات اجتماعيه اجتماعيات سادس ابتدائي وطني 6',
      icon: 'landmark',
      accent: 'emerald',
      twinId: 'ss-g6-summaries',
      twinLabel: 'الانتقال إلى ملخصات السادس (13)'
    },
    {
      id: 'ss-g6-summaries',
      listId: 'PLMKHCx0bvXUU',
      title: 'ملخصات دروس الدراسات الاجتماعية — السادس الابتدائي',
      stage: 'primary',
      stageLabel: 'الابتدائية',
      grade: 'g6',
      gradeLabel: 'السادس الابتدائي',
      format: 'summaries',
      formatLabel: 'ملخصات ومراجعة',
      isVertical: false,
      count: 13,
      metric: '13 ملخصاً',
      desc: 'ملخصات مرئية موجزة ومنظمة لمراجعة دروس مادة الدراسات الاجتماعية للصف السادس الابتدائي بسرعة وإتقان.',
      keywords: 'ملخصات مراجعه اجتماعيات سادس ابتدائي 6',
      icon: 'sparkles',
      accent: 'ochre',
      twinId: 'ss-g6-lessons',
      twinLabel: 'الانتقال إلى الشروحات الكاملة (14)'
    },

    /* --- المرحلة المتوسطة (10 سلاسل) --- */
    {
      id: 'ss-g7',
      listId: 'PLulrwYqncighfOyNqGgl6wDXUurarct0h',
      title: 'مقرر الدراسات الاجتماعية — الأول المتوسط (الصف السابع)',
      stage: 'intermediate',
      stageLabel: 'المتوسطة',
      grade: 'g7',
      gradeLabel: 'الأول المتوسط',
      format: 'lessons',
      formatLabel: 'شروح وملخصات',
      isVertical: false,
      count: 74,
      metric: '74 درساً',
      desc: 'مكتبة شاملة تغطي الكون والمجموعة الشمسية وشكل الأرض والحضارات القديمة والدولة الإسلامية للأول المتوسط.',
      keywords: 'دراسات اجتماعيه اجتماعيات اول متوسط سابع 7',
      icon: 'compass',
      accent: 'emerald'
    },
    {
      id: 'ss-g8',
      listId: 'PLulrwYqncigi5JvG4_US8s2unQ1H7POWx',
      title: 'مقرر الدراسات الاجتماعية — الثاني المتوسط (الصف الثامن)',
      stage: 'intermediate',
      stageLabel: 'المتوسطة',
      grade: 'g8',
      gradeLabel: 'الثاني المتوسط',
      format: 'lessons',
      formatLabel: 'شروح منهجية',
      isVertical: false,
      count: 14,
      metric: '14 درساً',
      desc: 'شروح وملخصات الدولة الأموية والعباسية وأغلفة كوكب الأرض والوحدات الجغرافية للصف الثاني المتوسط.',
      keywords: 'دراسات اجتماعيه اجتماعيات ثاني متوسط ثامن الدوله الامويه 8',
      icon: 'landmark',
      accent: 'ochre'
    },
    {
      id: 'ss-g9-full',
      listId: 'PLJ-bXcgp79C8',
      title: 'مقرر الدراسات الاجتماعية الشامل — الثالث المتوسط',
      stage: 'intermediate',
      stageLabel: 'المتوسطة',
      grade: 'g9',
      gradeLabel: 'الثالث المتوسط',
      format: 'lessons',
      formatLabel: 'شروح منهجية',
      isVertical: false,
      count: 52,
      metric: '52 درساً',
      desc: 'السلسلة المرجعية الكاملة لشرح جميع وحدات ودروس الدراسات الاجتماعية للصف الثالث المتوسط (الصف التاسع).',
      keywords: 'دراسات اجتماعيه اجتماعيات ثالث متوسط تاسع 9',
      icon: 'globe',
      accent: 'emerald',
      twinId: 'ss-g9-rev',
      twinLabel: 'الانتقال للملخصات المركزة (11)'
    },
    {
      id: 'ss-g9-rev',
      listId: 'PLdyrhcTGNZVs',
      title: 'مراجعات وملخصات الدراسات الاجتماعية — الثالث المتوسط',
      stage: 'intermediate',
      stageLabel: 'المتوسطة',
      grade: 'g9',
      gradeLabel: 'الثالث المتوسط',
      format: 'summaries',
      formatLabel: 'ملخصات ومراجعة',
      isVertical: false,
      count: 11,
      metric: '11 ملخصاً',
      desc: 'حلقات مراجعة مركزة لأهم وحدات ودروس الدراسات الاجتماعية للصف الثالث المتوسط للاستذكار السريع.',
      keywords: 'ملخصات مراجعه اجتماعيات ثالث متوسط تاسع 9',
      icon: 'sparkles',
      accent: 'ochre',
      twinId: 'ss-g9-full',
      twinLabel: 'الانتقال للسلسلة الكاملة (52)'
    },
    {
      id: 'critical-g9',
      listId: 'PLV7HWur4B91A',
      title: 'مقرر التفكير الناقد — الثالث المتوسط',
      stage: 'intermediate',
      stageLabel: 'المتوسطة',
      grade: 'g9',
      gradeLabel: 'الثالث المتوسط',
      format: 'lessons',
      formatLabel: 'شروح منهجية',
      isVertical: false,
      count: 36,
      metric: '36 درساً',
      desc: 'شرح مهارات المنطق، تحليل الحجج، كشف المغالطات، واتخاذ القرار المنهجي لطلاب الصف الثالث المتوسط.',
      keywords: 'تفكير ناقد منطق مغالطات ثالث متوسط تاسع 9',
      icon: 'sparkles',
      accent: 'emerald'
    },
    {
      id: 'science-g9',
      listId: 'PLXiMqiBWKnxY',
      title: 'مقرر العلوم — الثالث المتوسط (الصف التاسع)',
      stage: 'intermediate',
      stageLabel: 'المتوسطة',
      grade: 'g9',
      gradeLabel: 'الثالث المتوسط',
      format: 'lessons',
      formatLabel: 'شروح منهجية',
      isVertical: false,
      count: 30,
      metric: '30 درساً',
      desc: 'شروحات علمية واضحة لوحدات الكيمياء والفيزياء والأحياء في مقرر العلوم للصف الثالث المتوسط.',
      keywords: 'علوم كيمياء فيزياء ثالث متوسط تاسع 9',
      icon: 'flask',
      accent: 'emerald'
    },
    {
      id: 'sg3-g9',
      listId: 'PLaeixeZzloSo',
      title: 'اللغة الإنجليزية SUPER GOAL 3 — الثالث المتوسط',
      stage: 'intermediate',
      stageLabel: 'المتوسطة',
      grade: 'g9',
      gradeLabel: 'الثالث المتوسط',
      format: 'lessons',
      formatLabel: 'شروح منهجية',
      isVertical: false,
      count: 24,
      metric: '24 درساً',
      desc: 'شرح قواعد ومفردات ومهارات القراءة والاستماع لوحدات مقرر SUPER GOAL 3 للصف الثالث المتوسط.',
      keywords: 'انجليزي سوبر قول ثالث متوسط تاسع english super goal 3 9',
      icon: 'languages',
      accent: 'ochre'
    },
    {
      id: 'chinese-g9',
      listId: 'PLMxVVZfGnhFs',
      title: 'مقرر اللغة الصينية — الثالث المتوسط (شرح ومراجعة)',
      stage: 'intermediate',
      stageLabel: 'المتوسطة',
      grade: 'g9',
      gradeLabel: 'الثالث المتوسط',
      format: 'lessons',
      formatLabel: 'شروح ومراجعة',
      isVertical: false,
      count: 21,
      metric: '21 درساً',
      desc: 'تبسيط النطق الصوتي (Pinyin) والرموز والمحادثات الأساسية ومراجعات مقرر اللغة الصينية للثالث المتوسط.',
      keywords: 'لغه صينيه صيني ثالث متوسط تاسع chinese 9',
      icon: 'languages',
      accent: 'terracotta'
    },
    {
      id: 'art-g9',
      listId: 'PLKqfsRFwM_VY',
      title: 'مقرر التربية الفنية — الثالث المتوسط',
      stage: 'intermediate',
      stageLabel: 'المتوسطة',
      grade: 'g9',
      gradeLabel: 'الثالث المتوسط',
      format: 'lessons',
      formatLabel: 'شروح منهجية',
      isVertical: false,
      count: 13,
      metric: '13 درساً',
      desc: 'شروح مجالات الرسم والتشكيل والزخرفة والفنون التطبيقية في مقرر التربية الفنية للصف الثالث المتوسط.',
      keywords: 'تربيه فنيه رسم فنون ثالث متوسط تاسع 9',
      icon: 'palette',
      accent: 'ochre'
    },
    {
      id: 'maqamat-g9',
      listId: 'PLc8k9ejNTe5o',
      title: 'مقرر المقامات الشرقية — الثالث المتوسط',
      stage: 'intermediate',
      stageLabel: 'المتوسطة',
      grade: 'g9',
      gradeLabel: 'الثالث المتوسط',
      format: 'audio_tech',
      formatLabel: 'ثقافة صوتية',
      isVertical: false,
      count: 4,
      metric: '4 دروس',
      desc: 'تعريف تعليمي مبسط بالمقامات الصوتية الشرقية وخصائصها السمعية ضمن المقررات الإثرائية للثالث المتوسط.',
      keywords: 'مقامات شرقيه صوتيات موسيقي ثالث متوسط تاسع 9',
      icon: 'music',
      accent: 'terracotta'
    },

    /* --- المرحلة الثانوية - نظام المسارات (5 سلاسل) --- */
    {
      id: 'math1-hs1',
      listId: 'PLOaNlOAxHz-A',
      title: 'مقرر الرياضيات 1 (كتاب التمارين) — الأول الثانوي',
      stage: 'secondary',
      stageLabel: 'الثانوية',
      grade: 'hs1',
      gradeLabel: 'الأول الثانوي (مسارات)',
      format: 'lessons',
      formatLabel: 'شروح وحلول تمارين',
      isVertical: false,
      count: 115,
      metric: '115 درساً',
      desc: 'أكبر سلسلة تطبيقية مفصلة لحل وشرح تمارين المنطق والتبرير والهندسة في كتاب التمارين لمقرر الرياضيات 1.',
      keywords: 'رياضيات 1 كتاب التمارين اول ثانوي اولي ثانوي مسارات منطق هندسه 10',
      icon: 'calculator',
      accent: 'emerald'
    },
    {
      id: 'ss-hs1-lessons',
      listId: 'PLRJlv3UKxQpo',
      title: 'شروح الدراسات الاجتماعية — الأول الثانوي (السنة المشتركة)',
      stage: 'secondary',
      stageLabel: 'الثانوية',
      grade: 'hs1',
      gradeLabel: 'الأول الثانوي (مسارات)',
      format: 'lessons',
      formatLabel: 'شروح منهجية',
      isVertical: false,
      count: 19,
      metric: '19 درساً',
      desc: 'شروح منهجية لقضايا الجغرافيا السياسية والمنظمات الدولية (الأمم المتحدة، مجموعة العشرين، أوبك) ومكانة المملكة.',
      keywords: 'دراسات اجتماعيه اجتماعيات اول ثانوي سنه اولي مشتركه مسارات 10',
      icon: 'globe',
      accent: 'emerald',
      twinId: 'ss-hs1-summaries',
      twinLabel: 'الانتقال إلى ملخصات أول ثانوي (19)'
    },
    {
      id: 'ss-hs1-summaries',
      listId: 'PLEyh3e7esllI',
      title: 'ملخصات دروس الدراسات الاجتماعية — الأول الثانوي',
      stage: 'secondary',
      stageLabel: 'الثانوية',
      grade: 'hs1',
      gradeLabel: 'الأول الثانوي (مسارات)',
      format: 'summaries',
      formatLabel: 'ملخصات ومراجعة',
      isVertical: false,
      count: 19,
      metric: '19 ملخصاً',
      desc: 'ملخصات مركزة لجميع دروس الدراسات الاجتماعية للصف الأول الثانوي للمراجعة النهائية واستيعاب المفاهيم.',
      keywords: 'ملخصات مراجعه اجتماعيات اول ثانوي مسارات 10',
      icon: 'sparkles',
      accent: 'ochre',
      twinId: 'ss-hs1-lessons',
      twinLabel: 'الانتقال إلى الشروحات الكاملة (19)'
    },
    {
      id: 'hist-hs2-lessons',
      listId: 'PLbVZz6tDIz3Y',
      title: 'مقرر التاريخ (الشروحات الكاملة) — الثاني الثانوي مسارات',
      stage: 'secondary',
      stageLabel: 'الثانوية',
      grade: 'hs2',
      gradeLabel: 'الثاني الثانوي (مسارات)',
      format: 'lessons',
      formatLabel: 'شروح منهجية',
      isVertical: false,
      count: 38,
      metric: '38 درساً',
      desc: 'شروحات تاريخية معمقة لدروس مقرر التاريخ في السنة الثانية من نظام المسارات بأسلوب تحليلي موثق.',
      keywords: 'تاريخ ثاني ثانوي سنه ثانيه مسارات شرح 11',
      icon: 'landmark',
      accent: 'ochre',
      twinId: 'hist-hs2-rev',
      twinLabel: 'الانتقال لنسخة الملخصات والمراجعة (37)'
    },
    {
      id: 'hist-hs2-rev',
      listId: 'PLd8JxgkcxHVs',
      title: 'مقرر التاريخ (الملخصات والمراجعة) — الثاني الثانوي مسارات',
      stage: 'secondary',
      stageLabel: 'الثانوية',
      grade: 'hs2',
      gradeLabel: 'الثاني الثانوي (مسارات)',
      format: 'summaries',
      formatLabel: 'ملخصات ومراجعة',
      isVertical: false,
      count: 37,
      metric: '37 ملخصاً',
      desc: 'سلسلة موازية لتثبيت الأحداث التاريخية والتسلسل الزمني والمفاهيم المحورية لطلاب السنة الثانية مسارات.',
      keywords: 'تاريخ ملخصات مراجعه ثاني ثانوي سنه 2 مسارات 11',
      icon: 'sparkles',
      accent: 'terracotta',
      twinId: 'hist-hs2-lessons',
      twinLabel: 'الانتقال للشروحات الكاملة (38)'
    },

    /* --- البودكاست والذكاء الاصطناعي والبرامج (سلسلتان) --- */
    {
      id: 'podcast-ai',
      listId: 'PLulrwYqnciggU0KtM1G--fTKCXVvuWvF4',
      title: 'بودكاست «اكتشف معنا»: الدراسات الاجتماعية بالذكاء الاصطناعي',
      stage: 'innovation',
      stageLabel: 'البودكاست والتقنية',
      grade: 'general',
      gradeLabel: 'جميع المراحل',
      format: 'audio_tech',
      formatLabel: 'بودكاست تعليمي',
      isVertical: false,
      count: 69,
      metric: '69 حلقة',
      desc: 'تجربة سمعية حوارية شيقة توظف الذكاء الاصطناعي بإشراف تربوي من أ. صالح العلي لتبسيط دروس الدراسات الاجتماعية.',
      keywords: 'بودكاست اكتشف معنا ذكاء اصطناعي صوتي استماع',
      icon: 'headphones',
      accent: 'terracotta'
    },
    {
      id: 'software-guides',
      listId: 'PLda9ldKtOWDY',
      title: 'شروح البرامج والأدوات الرقمية التعليمية',
      stage: 'innovation',
      stageLabel: 'البودكاست والتقنية',
      grade: 'general',
      gradeLabel: 'للمعلمين والطلاب',
      format: 'audio_tech',
      formatLabel: 'أدوات وتقنية',
      isVertical: false,
      count: 8,
      metric: '8 شروحات',
      desc: 'أدلة تطبيقية عملية لشرح البرامج والأدوات الرقمية المساندة للمعلم والطالب في الإنتاجية والتعلم.',
      keywords: 'شروح برامج تقنيه تطبيقات حاسب معلمين ادوات',
      icon: 'cpu',
      accent: 'emerald'
    }
  ];

  /* فهرس سريع للوصول بالقيمة id */
  var PLAYLIST_BY_ID = {};
  for (var pIdx = 0; pIdx < PLAYLISTS.length; pIdx++) {
    var item = PLAYLISTS[pIdx];
    item._searchBlob = normalizeArabic(
      [item.title, item.stageLabel, item.gradeLabel, item.formatLabel, item.desc, item.keywords, item.metric].join(' ')
    );
    PLAYLIST_BY_ID[item.id] = item;
  }

  /* المسارات السبعة لمنهجية حقيبة الطالب التعليمية (ركن المعلم والمدارس) */
  var PILLARS = [
    {
      step: 'المسار 01',
      title: 'التحليل والتقطيع الدقيق للكتاب المدرسي',
      format: 'ملفات PDF مفهرسة لكل درس',
      desc: 'تحليل البنية المنهجية للكتاب المدرسي واستخراج الفهرس الفعلي وتقسيم كل درس وتقويم وحدة في ملف مستقل يسهل الرجوع إليه.',
      bullets: [
        'تسمية قياسية موحدة تتضمن رقم الدرس وعنوانه وأرقام صفحات الكتاب الرسمية.',
        'فحص برمجي وبصري لضمان سلامة الصفحات من أي اقتصاص أو نقص.',
        'تنظيم هرمي متدرج حسب المرحلة والصف والفصل الدراسي.'
      ]
    },
    {
      step: 'المسار 02',
      title: 'الدليل الشامل للملخصات والمراجعة المركزة',
      format: 'مذكرات مراجعة موثقة بالصفحات',
      desc: 'بناء دليل مراجعة مركز لكل مقرر يجمع المفاهيم المحورية والنقاط الأساسية الموثقة بأرقام الصفحات مع أسئلة تقويمية.',
      bullets: [
        'التزام صارم بمحتوى الكتاب المدرسي المعتمد دون حشو خارجي.',
        'تنسيق بصري مريح للعين يراعي سهولة القراءة للطالب وولي الأمر.',
        'أسئلة مراجعة ختامية تقيس الفهم والاستيعاب قبل الاختبارات.'
      ]
    },
    {
      step: 'المسار 03',
      title: 'الحلول الرقمية النموذجية للأنشطة والتقاويم',
      format: 'كتاب محلول رقمياً بدقة علمية',
      desc: 'حل جميع الأنشطة الصفية وأسئلة الدروس وتقاويم الوحدات وتوثيقها رقمياً بوضوح وأناقة للمقارنة والتقويم الذاتي.',
      bullets: [
        'تمييز الإجابات النموذجية لونياً لسهولة المراجعة وتصحيح الأخطاء.',
        'مراعاة الصياغة اللغوية والعلمية المناسبة لكل مرحلة عمرية.',
        'تدقيق بصري يمنع تداخل النصوص مع الرسوم والخرائط الأصلية.'
      ]
    },
    {
      step: 'المسار 04',
      title: 'أوراق العمل التفاعلية وفق هرم بلوم',
      format: 'نماذج قابلة للتخصيص الصفي',
      desc: 'تصميم ورقة عمل لكل درس تتدرج معرفياً من التذكر والفهم إلى التطبيق والتحليل، وتراعي تنوع الذكاءات المتعددة.',
      bullets: [
        'نسخة مخصصة للطالب مرفقة بنموذج إجابة وإرشادات تربوية للمعلم.',
        'مواءمة الأنشطة للخصائص النمائية من الصفوف الأولية حتى نظام المسارات.',
        'قابلة للتوظيف الفوري في التعلم التعاوني أو الواجبات المنزلية.'
      ]
    },
    {
      step: 'المسار 05',
      title: 'الاختبارات القصيرة المقننة ونماذج الإجابة',
      format: 'أدوات قياس وتقويم معيارية',
      desc: 'إعداد اختبارات قصيرة مقننة لكل وحدة دراسية وفق معايير القياس التربوي، جاهزة للطباعة والتطبيق الصفي المباشر.',
      bullets: [
        'توازن بين الأسئلة الموضوعية والمقالية القصيرة المرتبطة بأهداف الدرس.',
        'مفتاح تصحيح دقيق وتوزيع واضح للدرجات ييسر التغذية الراجعة.',
        'تصميم منظم في صفحة واحدة يقلل قلق الاختبار لدى المتعلم.'
      ]
    },
    {
      step: 'المسار 06',
      title: 'تخطيط الحصص الدراسية (45 دقيقة)',
      format: 'خطة تدريسية إجرائية للمعلم',
      desc: 'توزيع زمن الحصة الصفية بدقة تربوية: تهيئة حافزة، تدريس صريح، ممارسة موجهة، وغلق تقويمي ختامي.',
      bullets: [
        'دمج ورقة العمل التفاعلية بسلاسة ضمن زمن الممارسة الموجهة.',
        'تضمين استراتيجيات التمايز لمراعاة الفروق الفردية والموهوبين.',
        'ربط الغلق الختامي بتقويم تكويني سريع يقيس تحقق نواتج التعلم.'
      ]
    },
    {
      step: 'المسار 07',
      title: 'الشروحات المرئية والريلز بالنظام المزدوج',
      format: 'أفقي (16:9) + عمودي للجوال (9:16)',
      desc: 'إنتاج شروحات مرئية عالية الجودة بصوت عربي نقي عبر نمطين متكاملين: عرض أفقي للشاشات وعرض عمودي سريع للهواتف.',
      bullets: [
        'أكثر من 1,048 فيديو تعليمياً منشوراً عبر 33 قائمة تشغيل منظمة.',
        'تعليق صوتي واضح بدون موسيقى مع ختام تفاعلي («سؤال الأبطال»).',
        'إتاحة المشاهدة المباشرة الخالية من المشتتات داخل هذه البوابة.'
      ]
    }
  ];

  /* أسئلة التقويم التكويني السريع («سؤال الأبطال») */
  var QUIZZES = [
    {
      stageTag: 'الابتدائية • العلوم',
      question: 'كيف تساعد الأشواك نباتات الصحراء على البقاء في البيئة الحارة الجافة؟',
      options: [
        'تساعدها على الاحتفاظ بالماء وتقليل فقده',
        'تساعدها على التخلص السريع من الماء الزائد',
        'تمنع وصول ضوء الشمس إلى الجذور تماماً'
      ],
      correct: 0,
      feedback: 'أحسنت يا بطل! الأشواك تقلل فقد الماء في الصحراء، بينما الأوراق الكبيرة في الغابة تساعد على التخلص من الماء الزائد.',
      playlistId: 'sci-g1-h'
    },
    {
      stageTag: 'المتوسطة • الدراسات الاجتماعية',
      question: 'ما المدينة التي اتخذها الأمويون عاصمةً للدولة الأموية؟',
      options: [
        'بغداد',
        'دمشق',
        'القيروان'
      ],
      correct: 1,
      feedback: 'إجابة موفقة! اتخذت الدولة الأموية من دمشق عاصمةً لها منذ عهد معاوية بن أبي سفيان رضي الله عنه.',
      playlistId: 'ss-g8'
    },
    {
      stageTag: 'الثانوية • الرياضيات 1 (المنطق)',
      question: 'إذا كانت العبارة الشرطية (إذا كان الشكل مربعاً فإنه مستطيل) صائبة، فهل عكسها يكون صائباً بالضرورة؟',
      options: [
        'لا، ليس بالضرورة؛ لأن كل مربع مستطيل وليس كل مستطيل مربعاً',
        'نعم، عكس العبارة الشرطية الصائبة يكون صائباً دائماً',
        'لا يمكن تحديد قيمة الصواب للعكس في الهندسة'
      ],
      correct: 0,
      feedback: 'تفكير منطقي رائع! العبارة الشرطية الصائبة لا تضمن صواب عكسها، والمستطيل غير متطابق الأضلاع مثال مضاد واضح.',
      playlistId: 'math1-hs1'
    }
  ];

  var STAGE_DEFAULT_PLAYLIST = {
    all: 'math-g1',
    primary: 'math-g1',
    intermediate: 'ss-g7',
    secondary: 'math1-hs1',
    innovation: 'podcast-ai'
  };

  var GRADE_LABELS = {
    g1: 'الأول الابتدائي',
    g4: 'الرابع الابتدائي',
    g5: 'الخامس الابتدائي',
    g6: 'السادس الابتدائي',
    g7: 'الأول المتوسط',
    g8: 'الثاني المتوسط',
    g9: 'الثالث المتوسط',
    hs1: 'الأول الثانوي',
    hs2: 'الثاني الثانوي',
    general: 'عام وتقني'
  };

  /* حالة التطبيق التفاعلية */
  var state = {
    stage: 'all',
    grade: 'all',
    format: 'all',
    query: '',
    activePlaylistId: 'math-g1',
    savedIds: loadSavedPlaylists(),
    activePillar: 0,
    quizIndex: 0
  };

  function loadSavedPlaylists() {
    try {
      var raw = localStorage.getItem('saleh_saved_playlists');
      if (!raw) return [];
      var parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed.filter(function (id) { return Boolean(PLAYLIST_BY_ID[id]); });
    } catch (e) {
      return [];
    }
  }

  function persistSavedPlaylists() {
    try {
      localStorage.setItem('saleh_saved_playlists', JSON.stringify(state.savedIds));
    } catch (e) {}
  }

  function isSaved(id) {
    return state.savedIds.indexOf(id) !== -1;
  }

  function toggleSaved(id) {
    if (!PLAYLIST_BY_ID[id]) return;
    var idx = state.savedIds.indexOf(id);
    if (idx === -1) state.savedIds.push(id);
    else state.savedIds.splice(idx, 1);
    persistSavedPlaylists();
    renderPlayerMeta();
    renderAllFiltersAndWorks();
  }

  /* ========================================================================
     المشغّل الصفي المدمج (#classroomPlayer)
     ======================================================================== */
  function selectPlaylistToPlay(id, shouldScroll) {
    var item = PLAYLIST_BY_ID[id];
    if (!item) return;
    var changed = state.activePlaylistId !== item.id;
    state.activePlaylistId = item.id;

    var iframe = document.getElementById('playlistEmbedFrame');
    var wrap = document.getElementById('playerFrameWrap');
    if (iframe && (changed || !iframe.getAttribute('src'))) {
      iframe.setAttribute('src', getEmbedUrl(item.listId));
      iframe.setAttribute('title', 'مشغل قائمة التشغيل: ' + item.title);
    }
    if (wrap) {
      wrap.classList.toggle('is-vertical', Boolean(item.isVertical));
    }

    renderPlayerMeta();
    renderWorksGrid();

    if (shouldScroll) {
      var playerEl = document.getElementById('classroomPlayer');
      if (playerEl) playerEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function renderPlayerMeta() {
    var item = PLAYLIST_BY_ID[state.activePlaylistId] || PLAYLISTS[0];
    var stageBadge = document.getElementById('playerStageBadge');
    var formatBadge = document.getElementById('playerFormatBadge');
    var metricBadge = document.getElementById('playerMetricBadge');
    var titleEl = document.getElementById('playerTitle');
    var descEl = document.getElementById('playerDesc');
    var extLink = document.getElementById('playerYoutubeLink');
    var saveBtn = document.getElementById('playerSaveBtn');
    var saveLabel = document.getElementById('playerSaveLabel');
    var twinBtn = document.getElementById('playerTwinBtn');
    var twinLabel = document.getElementById('playerTwinLabel');

    if (stageBadge) stageBadge.textContent = item.stageLabel + ' • ' + item.gradeLabel;
    if (formatBadge) formatBadge.textContent = item.formatLabel;
    if (metricBadge) metricBadge.textContent = item.metric;
    if (titleEl) titleEl.textContent = item.title;
    if (descEl) descEl.textContent = item.desc;
    if (extLink) extLink.setAttribute('href', getYoutubePlaylistUrl(item.listId));

    if (saveBtn && saveLabel) {
      var saved = isSaved(item.id);
      saveBtn.classList.toggle('is-saved', saved);
      saveBtn.setAttribute('aria-pressed', saved ? 'true' : 'false');
      saveLabel.textContent = saved ? 'محفوظة في قائمتي ★' : 'حفظ للمذاكرة ☆';
    }

    if (twinBtn && twinLabel) {
      if (item.twinId && PLAYLIST_BY_ID[item.twinId]) {
        twinBtn.classList.remove('hidden');
        twinBtn.dataset.twinId = item.twinId;
        twinLabel.textContent = item.twinLabel || 'السلسلة الموازية';
      } else {
        twinBtn.classList.add('hidden');
        twinBtn.dataset.twinId = '';
      }
    }
  }

  /* ========================================================================
     الفلاتر التربوية الذكية (المرحلة + الصف + نوع المحتوى + البحث العربي)
     ======================================================================== */
  function getStageFilteredItems() {
    if (state.stage === 'saved') {
      return PLAYLISTS.filter(function (p) { return isSaved(p.id); });
    }
    if (state.stage === 'all') return PLAYLISTS.slice();
    return PLAYLISTS.filter(function (p) { return p.stage === state.stage; });
  }

  function getFullyFilteredItems() {
    var qNorm = normalizeArabic(state.query);
    var tokens = qNorm ? qNorm.split(' ') : [];

    return getStageFilteredItems().filter(function (item) {
      if (state.grade !== 'all' && item.grade !== state.grade) return false;
      if (state.format !== 'all' && item.format !== state.format) return false;
      if (tokens.length) {
        for (var i = 0; i < tokens.length; i++) {
          if (item._searchBlob.indexOf(tokens[i]) === -1) return false;
        }
      }
      return true;
    });
  }

  function renderStageFilters() {
    var container = document.getElementById('stageFilters');
    if (!container) return;
    container.textContent = '';

    var counts = { all: PLAYLISTS.length, primary: 0, intermediate: 0, secondary: 0, innovation: 0 };
    for (var i = 0; i < PLAYLISTS.length; i++) {
      counts[PLAYLISTS[i].stage] = (counts[PLAYLISTS[i].stage] || 0) + 1;
    }

    var defs = [
      { key: 'all', label: 'كل السلاسل (' + counts.all + ')' },
      { key: 'primary', label: 'الابتدائية (' + counts.primary + ')' },
      { key: 'intermediate', label: 'المتوسطة (' + counts.intermediate + ')' },
      { key: 'secondary', label: 'الثانوية (' + counts.secondary + ')' },
      { key: 'innovation', label: 'البودكاست والتقنية (' + counts.innovation + ')' },
      { key: 'saved', label: 'محفوظاتي (' + state.savedIds.length + ')' }
    ];

    for (var d = 0; d < defs.length; d++) {
      (function (def) {
        var active = state.stage === def.key;
        var btn = el('button', {
          type: 'button',
          className: 'filter-pill' + (active ? ' active' : ''),
          'aria-pressed': active ? 'true' : 'false',
          text: def.label
        });
        btn.addEventListener('click', function () {
          state.stage = def.key;
          state.grade = 'all';
          renderAllFiltersAndWorks();
        });
        container.appendChild(btn);
      })(defs[d]);
    }
  }

  function renderGradeFilters() {
    var row = document.getElementById('gradeFilterRow');
    var container = document.getElementById('gradeFilters');
    if (!row || !container) return;
    container.textContent = '';

    var stageItems = getStageFilteredItems();
    var gradeCounts = {};
    var gradeOrder = ['g1', 'g4', 'g5', 'g6', 'g7', 'g8', 'g9', 'hs1', 'hs2', 'general'];
    for (var i = 0; i < stageItems.length; i++) {
      var g = stageItems[i].grade;
      gradeCounts[g] = (gradeCounts[g] || 0) + 1;
    }

    var availableGrades = gradeOrder.filter(function (g) { return gradeCounts[g] > 0; });
    if (availableGrades.length <= 1) {
      row.classList.add('hidden');
      return;
    }
    row.classList.remove('hidden');

    var allBtn = el('button', {
      type: 'button',
      className: 'filter-pill sub-pill' + (state.grade === 'all' ? ' active' : ''),
      'aria-pressed': state.grade === 'all' ? 'true' : 'false',
      text: 'كل الصفوف'
    });
    allBtn.addEventListener('click', function () {
      state.grade = 'all';
      renderGradeFilters();
      renderWorksGrid();
    });
    container.appendChild(allBtn);

    for (var j = 0; j < availableGrades.length; j++) {
      (function (gKey) {
        var active = state.grade === gKey;
        var btn = el('button', {
          type: 'button',
          className: 'filter-pill sub-pill' + (active ? ' active' : ''),
          'aria-pressed': active ? 'true' : 'false',
          text: GRADE_LABELS[gKey] + ' (' + gradeCounts[gKey] + ')'
        });
        btn.addEventListener('click', function () {
          state.grade = gKey;
          renderGradeFilters();
          renderWorksGrid();
        });
        container.appendChild(btn);
      })(availableGrades[j]);
    }
  }

  function renderFormatFilters() {
    var container = document.getElementById('formatFilters');
    if (!container) return;
    container.textContent = '';

    var formats = [
      { key: 'all', label: 'جميع الأنواع' },
      { key: 'lessons', label: 'شروح الدروس' },
      { key: 'summaries', label: 'ملخصات ومراجعة' },
      { key: 'vertical', label: 'نسخة الجوال العمودية (9:16)' },
      { key: 'audio_tech', label: 'بودكاست وأناشيد وبرامج' }
    ];

    for (var i = 0; i < formats.length; i++) {
      (function (fmt) {
        var active = state.format === fmt.key;
        var btn = el('button', {
          type: 'button',
          className: 'filter-pill sub-pill' + (active ? ' active' : ''),
          'aria-pressed': active ? 'true' : 'false',
          text: fmt.label
        });
        btn.addEventListener('click', function () {
          state.format = fmt.key;
          renderFormatFilters();
          renderWorksGrid();
        });
        container.appendChild(btn);
      })(formats[i]);
    }
  }

  function getToneClasses(accent) {
    if (accent === 'ochre') return { topBar: 'topbar-ochre', tone: 'tone-ochre' };
    if (accent === 'terracotta') return { topBar: 'topbar-terracotta', tone: 'tone-terracotta' };
    return { topBar: 'topbar-emerald', tone: 'tone-emerald' };
  }

  function renderWorksGrid() {
    var grid = document.getElementById('worksGrid');
    var empty = document.getElementById('emptyWorks');
    var statusEl = document.getElementById('resultsCountText');
    var resetBtn = document.getElementById('resetFiltersBtn');
    if (!grid || !empty) return;

    var filtered = getFullyFilteredItems();
    var hasActiveFilter = state.stage !== 'all' || state.grade !== 'all' || state.format !== 'all' || state.query.trim() !== '';
    if (resetBtn) resetBtn.classList.toggle('hidden', !hasActiveFilter);

    if (statusEl) {
      statusEl.textContent = 'يعرض الآن ' + filtered.length + ' من أصل ' + PLAYLISTS.length + ' قائمة تشغيل تعليمية';
    }

    grid.textContent = '';
    if (!filtered.length) {
      empty.classList.remove('hidden');
      return;
    }
    empty.classList.add('hidden');

    var frag = document.createDocumentFragment();
    for (var i = 0; i < filtered.length; i++) {
      (function (item) {
        var tone = getToneClasses(item.accent);
        var isPlaying = state.activePlaylistId === item.id;
        var saved = isSaved(item.id);

        var playBtn = el('button', {
          type: 'button',
          className: 'play-here-btn',
          'aria-label': 'تشغيل سلسلة ' + item.title + ' داخل الموقع'
        }, [
          createIcon('play', 'icon-sm', true),
          el('span', { text: isPlaying ? 'قيد التشغيل في المشغّل' : 'شاهد السلسلة داخل الموقع' })
        ]);
        playBtn.addEventListener('click', function () {
          selectPlaylistToPlay(item.id, true);
        });

        var saveMiniBtn = el('button', {
          type: 'button',
          className: 'mini-action-btn' + (saved ? ' is-saved' : ''),
          'aria-label': saved ? 'إزالة من محفوظاتي' : 'حفظ السلسلة في محفوظاتي',
          'aria-pressed': saved ? 'true' : 'false',
          title: saved ? 'محفوظة في قائمتي' : 'حفظ للمذاكرة'
        }, [createIcon('star', 'icon-sm', saved)]);
        saveMiniBtn.addEventListener('click', function () {
          toggleSaved(item.id);
        });

        var ytMiniLink = el('a', {
          href: getYoutubePlaylistUrl(item.listId),
          target: '_blank',
          rel: 'noopener noreferrer',
          className: 'mini-action-btn',
          'aria-label': 'فتح ' + item.title + ' في يوتيوب',
          title: 'فتح في يوتيوب'
        }, [createIcon('external', 'icon-sm', false)]);

        var card = el('article', {
          className: 'work-card' + (isPlaying ? ' is-playing' : '')
        }, [
          el('div', {}, [
            el('div', { className: 'card-topbar ' + tone.topBar }),
            el('div', { className: 'work-card-content' }, [
              el('div', { className: 'work-card-head' }, [
                el('div', { className: 'work-icon-box ' + tone.tone }, [
                  createIcon(item.icon, 'icon-md', false)
                ]),
                el('div', { className: 'work-tags' }, [
                  el('span', { className: 'tag-chip ' + tone.tone, text: item.formatLabel }),
                  el('span', { className: 'tag-chip tag-neutral', text: item.metric })
                ])
              ]),
              el('div', { className: 'work-grade-line', text: item.stageLabel + ' • ' + item.gradeLabel }),
              el('h3', { className: 'work-title', text: item.title }),
              el('p', { className: 'work-desc', text: item.desc })
            ])
          ]),
          el('div', { className: 'work-card-footer' }, [
            playBtn,
            el('div', { className: 'card-mini-actions' }, [saveMiniBtn, ytMiniLink])
          ])
        ]);

        frag.appendChild(card);
      })(filtered[i]);
    }
    grid.appendChild(frag);
  }

  function renderAllFiltersAndWorks() {
    renderStageFilters();
    renderGradeFilters();
    renderFormatFilters();
    renderWorksGrid();
  }

  /* ========================================================================
     الرسم البياني التفاعلي القابل للنقر لأكبر 10 سلاسل (#topPlaylistsBars)
     ======================================================================== */
  function renderTopPlaylistsChart() {
    var container = document.getElementById('topPlaylistsBars');
    if (!container) return;
    container.textContent = '';

    var sorted = PLAYLISTS.slice().sort(function (a, b) { return b.count - a.count; }).slice(0, 10);
    var maxCount = sorted[0] ? sorted[0].count : 115;

    var frag = document.createDocumentFragment();
    for (var i = 0; i < sorted.length; i++) {
      (function (item, idx) {
        var pct = Math.max(8, Math.round((item.count / maxCount) * 100));
        var svgBar = document.createElementNS(SVG_NS, 'svg');
        svgBar.setAttribute('viewBox', '0 0 100 8');
        svgBar.setAttribute('preserveAspectRatio', 'none');
        svgBar.setAttribute('aria-hidden', 'true');
        svgBar.setAttribute('class', 'bar-svg');

        var rect = document.createElementNS(SVG_NS, 'rect');
        rect.setAttribute('x', String(100 - pct));
        rect.setAttribute('y', '0');
        rect.setAttribute('width', String(pct));
        rect.setAttribute('height', '8');
        rect.setAttribute('rx', '4');
        rect.setAttribute('class', 'bar-tone-' + (idx % 4));
        svgBar.appendChild(rect);

        var rowBtn = el('button', {
          type: 'button',
          className: 'bar-row-btn',
          'aria-label': item.title + ' — ' + item.metric + ' (انقر لتشغيل السلسلة)'
        }, [
          el('div', { className: 'bar-row-meta' }, [
            el('span', { text: item.title }),
            el('span', { text: item.metric })
          ]),
          el('div', { className: 'bar-track' }, [svgBar])
        ]);

        rowBtn.addEventListener('click', function () {
          selectPlaylistToPlay(item.id, true);
        });
        frag.appendChild(rowBtn);
      })(sorted[i], i);
    }
    container.appendChild(frag);
  }

  /* ========================================================================
     ركن التقويم التكويني التفاعلي («سؤال الأبطال»)
     ======================================================================== */
  function renderQuiz() {
    var qData = QUIZZES[state.quizIndex];
    var tagEl = document.getElementById('quizStageTag');
    var qEl = document.getElementById('quizQuestion');
    var optsEl = document.getElementById('quizOptions');
    var fbEl = document.getElementById('quizFeedback');
    if (!qData || !qEl || !optsEl || !fbEl) return;

    if (tagEl) tagEl.textContent = qData.stageTag;
    qEl.textContent = qData.question;
    optsEl.textContent = '';
    fbEl.textContent = '';
    fbEl.classList.add('hidden');

    var buttons = [];
    for (var i = 0; i < qData.options.length; i++) {
      (function (optText, idx) {
        var btn = el('button', {
          type: 'button',
          className: 'quiz-opt-btn',
          text: optText
        });
        btn.addEventListener('click', function () {
          for (var b = 0; b < buttons.length; b++) {
            buttons[b].disabled = true;
            if (b === qData.correct) buttons[b].classList.add('is-correct');
          }
          if (idx !== qData.correct) btn.classList.add('is-wrong');
          fbEl.textContent = qData.feedback;
          fbEl.classList.remove('hidden');
        });
        buttons.push(btn);
        optsEl.appendChild(btn);
      })(qData.options[i], i);
    }
  }

  /* ========================================================================
     ركن المعلم: منهجية حقيبة الطالب التعليمية (المسارات السبعة)
     ======================================================================== */
  function renderPillars() {
    var nav = document.getElementById('pillarsNav');
    var stepEl = document.getElementById('pillarStepBadge');
    var formatEl = document.getElementById('pillarFormatBadge');
    var titleEl = document.getElementById('pillarDetailTitle');
    var descEl = document.getElementById('pillarDetailDesc');
    var listEl = document.getElementById('pillarDetailBullets');
    if (!nav || !titleEl || !listEl) return;

    nav.textContent = '';
    for (var i = 0; i < PILLARS.length; i++) {
      (function (pillar, idx) {
        var active = state.activePillar === idx;
        var btn = el('button', {
          type: 'button',
          className: 'pillar-tab-btn' + (active ? ' active' : ''),
          'aria-pressed': active ? 'true' : 'false'
        }, [
          el('span', { text: String(idx + 1).padStart(2, '0') + ' • ' + pillar.title }),
          createIcon('chevronLeft', 'icon-sm', false)
        ]);
        btn.addEventListener('click', function () {
          state.activePillar = idx;
          renderPillars();
        });
        nav.appendChild(btn);
      })(PILLARS[i], i);
    }

    var current = PILLARS[state.activePillar];
    if (stepEl) stepEl.textContent = current.step;
    if (formatEl) formatEl.textContent = current.format;
    titleEl.textContent = current.title;
    if (descEl) descEl.textContent = current.desc;

    listEl.textContent = '';
    for (var b = 0; b < current.bullets.length; b++) {
      listEl.appendChild(
        el('li', {}, [
          createIcon('check', 'icon-sm', false),
          el('span', { text: current.bullets[b] })
        ])
      );
    }
  }

  /* ========================================================================
     تهيئة الأحداث، المظهر، حماية البريد، وإمكانية الوصول بلوحة المفاتيح
     ======================================================================== */
  function resetAllFilters() {
    state.stage = 'all';
    state.grade = 'all';
    state.format = 'all';
    state.query = '';
    var input = document.getElementById('workSearch');
    var clearBtn = document.getElementById('clearSearchBtn');
    if (input) input.value = '';
    if (clearBtn) clearBtn.classList.add('hidden');
    renderAllFiltersAndWorks();
  }

  document.addEventListener('DOMContentLoaded', function () {
    /* تبديل الوضع الليلي والنهاري */
    var themeBtn = document.getElementById('themeToggle');
    if (themeBtn) {
      themeBtn.addEventListener('click', function () {
        var isDark = document.documentElement.classList.toggle('dark');
        try {
          localStorage.setItem('saleh_theme', isDark ? 'dark' : 'light');
        } catch (e) {}
      });
    }

    /* قائمة الجوال المتوافقة مع ARIA ولوحة المفاتيح */
    var mobileBtn = document.getElementById('mobileMenuBtn');
    var mobileMenu = document.getElementById('mobileMenu');
    function closeMobileMenu() {
      if (!mobileMenu || !mobileBtn) return;
      mobileMenu.classList.add('hidden');
      mobileBtn.setAttribute('aria-expanded', 'false');
    }
    if (mobileBtn && mobileMenu) {
      mobileBtn.addEventListener('click', function () {
        var willOpen = mobileMenu.classList.contains('hidden');
        mobileMenu.classList.toggle('hidden', !willOpen);
        mobileBtn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
      });
      var mobileLinks = mobileMenu.querySelectorAll('a');
      for (var m = 0; m < mobileLinks.length; m++) {
        mobileLinks[m].addEventListener('click', closeMobileMenu);
      }
      document.addEventListener('keydown', function (ev) {
        if (ev.key === 'Escape') closeMobileMenu();
      });
    }

    /* ربط بطاقات المراحل الثلاث العلوية بالمشغل والفلترة */
    var stageCards = document.querySelectorAll('[data-select-stage]');
    for (var s = 0; s < stageCards.length; s++) {
      stageCards[s].addEventListener('click', function () {
        var chosenStage = this.getAttribute('data-select-stage') || 'all';
        state.stage = chosenStage;
        state.grade = 'all';
        state.format = 'all';
        renderAllFiltersAndWorks();
        var defaultPl = STAGE_DEFAULT_PLAYLIST[chosenStage] || 'math-g1';
        selectPlaylistToPlay(defaultPl, false);
        var worksSection = document.getElementById('works');
        if (worksSection) worksSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }

    /* البحث العربي الفوري */
    var searchInput = document.getElementById('workSearch');
    var clearSearchBtn = document.getElementById('clearSearchBtn');
    if (searchInput) {
      searchInput.addEventListener('input', function (e) {
        state.query = e.target.value || '';
        if (clearSearchBtn) clearSearchBtn.classList.toggle('hidden', !state.query.trim());
        renderWorksGrid();
      });
    }
    if (clearSearchBtn && searchInput) {
      clearSearchBtn.addEventListener('click', function () {
        state.query = '';
        searchInput.value = '';
        clearSearchBtn.classList.add('hidden');
        searchInput.focus();
        renderWorksGrid();
      });
    }

    var resetBtn = document.getElementById('resetFiltersBtn');
    var emptyResetBtn = document.getElementById('emptyResetBtn');
    if (resetBtn) resetBtn.addEventListener('click', resetAllFilters);
    if (emptyResetBtn) emptyResetBtn.addEventListener('click', resetAllFilters);

    /* أزرار المشغل المدمج (حفظ + التبديل للسلسلة الموازية) */
    var playerSaveBtn = document.getElementById('playerSaveBtn');
    if (playerSaveBtn) {
      playerSaveBtn.addEventListener('click', function () {
        toggleSaved(state.activePlaylistId);
      });
    }
    var playerTwinBtn = document.getElementById('playerTwinBtn');
    if (playerTwinBtn) {
      playerTwinBtn.addEventListener('click', function () {
        var twinId = this.dataset.twinId;
        if (twinId && PLAYLIST_BY_ID[twinId]) {
          selectPlaylistToPlay(twinId, false);
        }
      });
    }

    /* زر السؤال التالي في تحدي الأبطال */
    var nextQuizBtn = document.getElementById('nextQuizBtn');
    if (nextQuizBtn) {
      nextQuizBtn.addEventListener('click', function () {
        state.quizIndex = (state.quizIndex + 1) % QUIZZES.length;
        renderQuiz();
      });
    }

    /* حماية البريد الإلكتروني من بوتات الحصاد مع نسخ سهل */
    var emailBtn = document.getElementById('protectedEmailBtn');
    var emailLabel = document.getElementById('protectedEmailLabel');
    if (emailBtn) {
      emailBtn.addEventListener('click', function () {
        var addr = ['saleh-alali', 'pm.me'].join('@');
        window.location.href = 'mailto:' + addr;
        if (navigator.clipboard && emailLabel) {
          navigator.clipboard.writeText(addr).then(function () {
            emailLabel.textContent = 'تم نسخ البريد: ' + addr;
          }).catch(function () {});
        }
      });
    }

    /* التشغيل الأولي لجميع الوحدات */
    renderAllFiltersAndWorks();
    selectPlaylistToPlay(state.activePlaylistId, false);
    renderTopPlaylistsChart();
    renderQuiz();
    renderPillars();
  });
})();
