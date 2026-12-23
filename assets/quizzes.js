/* ==========================================================================
   بوابة المعلم صالح العلي التعليمية — منطق فهرس مسابقات حقيبة الطالب
   Vanilla JS (ES5/ES6 Compatible) • Strict CSP ('self') • Zero innerHTML
   ========================================================================== */
(function () {
  'use strict';

  var RAW_DATA = Array.isArray(window.QUIZ_INDEX_DATA) ? window.QUIZ_INDEX_DATA : [];

  var KAHOOT_BASE = 'https://create.kahoot.it/details/';
  var BLOOKET_BASE = 'https://dashboard.blooket.com/set/';
  var GIMKIT_BASE = 'https://www.gimkit.com/view/';

  /* المستويات الدراسية تصاعدياً + فروع المسار الثانوي */
  var LEVELS = [
    { id: 1, name: 'الصف الأول الابتدائي', shortName: 'الأول الابتدائي', stage: 'primary', stageLabel: 'المرحلة الابتدائية' },
    { id: 2, name: 'الصف الثاني الابتدائي', shortName: 'الثاني الابتدائي', stage: 'primary', stageLabel: 'المرحلة الابتدائية' },
    { id: 3, name: 'الصف الثالث الابتدائي', shortName: 'الثالث الابتدائي', stage: 'primary', stageLabel: 'المرحلة الابتدائية' },
    { id: 4, name: 'الصف الرابع الابتدائي', shortName: 'الرابع الابتدائي', stage: 'primary', stageLabel: 'المرحلة الابتدائية' },
    { id: 5, name: 'الصف الخامس الابتدائي', shortName: 'الخامس الابتدائي', stage: 'primary', stageLabel: 'المرحلة الابتدائية' },
    { id: 6, name: 'الصف السادس الابتدائي', shortName: 'السادس الابتدائي', stage: 'primary', stageLabel: 'المرحلة الابتدائية' },
    { id: 7, name: 'الصف الأول المتوسط', shortName: 'الأول المتوسط', stage: 'intermediate', stageLabel: 'المرحلة المتوسطة' },
    { id: 8, name: 'الصف الثاني المتوسط', shortName: 'الثاني المتوسط', stage: 'intermediate', stageLabel: 'المرحلة المتوسطة' },
    { id: 9, name: 'الصف الثالث المتوسط', shortName: 'الثالث المتوسط', stage: 'intermediate', stageLabel: 'المرحلة المتوسطة' },
    {
      id: 10,
      name: 'الصف الأول الثانوي — السنة الأولى المشتركة',
      shortName: 'الأول الثانوي',
      stage: 'secondary',
      stageLabel: 'المرحلة الثانوية • نظام المسارات',
      branches: ['السنة الأولى المشتركة']
    },
    {
      id: 11,
      name: 'الصف الثاني الثانوي — نظام المسارات',
      shortName: 'الثاني الثانوي (مسارات)',
      stage: 'secondary',
      stageLabel: 'المرحلة الثانوية • نظام المسارات',
      branches: [
        'المسار العام',
        'مسار علوم الحاسب والهندسة',
        'مسار الصحة والحياة',
        'مسار إدارة الأعمال',
        'المسار الشرعي'
      ]
    },
    {
      id: 12,
      name: 'الصف الثالث الثانوي — نظام المسارات',
      shortName: 'الثالث الثانوي (مسارات)',
      stage: 'secondary',
      stageLabel: 'المرحلة الثانوية • نظام المسارات',
      branches: [
        'المسار العام',
        'مسار علوم الحاسب والهندسة',
        'مسار الصحة والحياة',
        'مسار إدارة الأعمال',
        'المسار الشرعي'
      ]
    }
  ];

  var LEVEL_BY_ID = {};
  for (var li = 0; li < LEVELS.length; li++) {
    LEVEL_BY_ID[LEVELS[li].id] = LEVELS[li];
  }

  /* الترتيب المنهجي للمقررات داخل كل مستوى دراسي */
  var COURSE_PRIORITY = [
    'الدراسات الإسلامية',
    'الدراسات الإسلامية القرآن الكريم',
    'الدراسات الإسلامية التوحيد',
    'الدراسات الإسلامية التفسير',
    'الدراسات الإسلامية الحديث',
    'الدراسات الإسلامية الفقه',
    'التجويد',
    'لغتي',
    'اللغة العربية',
    'لغتي الجميلة',
    'لغتي الجميلة ج1',
    'لغتي الجميلة ج2',
    'لغتي الخالدة',
    'الرياضيات',
    'الرياضيات كتاب التمارين',
    'العلوم',
    'العلوم كتاب النشاط',
    'العلوم كراسة النشاط',
    'العلوم كراسة التجارب العملية',
    'الدراسات الاجتماعية',
    'We Can 1',
    'We Can 2',
    'We Can 3',
    'Top Goal 1',
    'اللغة الإنجليزية SUPER GOAL 1',
    'اللغة الإنجليزية SUPER GOAL 1 Workbook',
    'اللغة الإنجليزية SUPER GOAL 2',
    'اللغة الإنجليزية SUPER GOAL 3',
    'اللغة الصينية',
    'المهارات الرقمية',
    'التفكير الناقد',
    'التربية الفنية',
    'المهارات الحياتية والأسرية'
  ];

  var COURSE_RANK = {};
  for (var ci = 0; ci < COURSE_PRIORITY.length; ci++) {
    COURSE_RANK[COURSE_PRIORITY[ci]] = ci + 1;
  }

  function compareCourses(a, b) {
    var ra = COURSE_RANK[a] || 999;
    var rb = COURSE_RANK[b] || 999;
    if (ra !== rb) return ra - rb;
    return a.localeCompare(b, 'ar');
  }

  /* تطبيع النص العربي والإنجليزي لتسهيل البحث مع بقاء البيانات المعروضة حرفية 100% */
  var ARABIC_DIACRITICS_RE = /[\u064B-\u065F\u0670\u0640]/g;
  var ARABIC_DIGITS = '٠١٢٣٤٥٦٧٨٩';

  function normalizeForSearch(str) {
    if (!str) return '';
    var s = String(str).toLowerCase();
    s = s.replace(ARABIC_DIACRITICS_RE, '');
    s = s.replace(/[أإآٱ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي');
    var out = '';
    for (var i = 0; i < s.length; i++) {
      var dIdx = ARABIC_DIGITS.indexOf(s.charAt(i));
      out += dIdx !== -1 ? String(dIdx) : s.charAt(i);
    }
    return out;
  }

  /* استخراج مفتاح ترتيب الدروس داخل المقرر حسب الجزء ورقم الصفحة والدرس */
  function extractLessonSortKey(title, originalIdx) {
    var partMatch = /ج(\d+)/.exec(title);
    var part = partMatch ? parseInt(partMatch[1], 10) : 0;
    var pageMatch = /ص\s*(\d+)/.exec(title);
    var hasNoPage = pageMatch ? 0 : 1;
    var page = pageMatch ? parseInt(pageMatch[1], 10) : 999999;
    return {
      part: part,
      hasNoPage: hasNoPage,
      page: page,
      idx: originalIdx
    };
  }

  function compareQuizItems(a, b) {
    if (a.sortKey.part !== b.sortKey.part) return a.sortKey.part - b.sortKey.part;
    if (a.sortKey.hasNoPage !== b.sortKey.hasNoPage) return a.sortKey.hasNoPage - b.sortKey.hasNoPage;
    if (a.sortKey.page !== b.sortKey.page) return a.sortKey.page - b.sortKey.page;
    return a.sortKey.idx - b.sortKey.idx;
  }

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      var keys = Object.keys(attrs);
      for (var i = 0; i < keys.length; i++) {
        var k = keys[i];
        var v = attrs[k];
        if (v === null || v === undefined) continue;
        if (k === 'className') node.className = v;
        else if (k === 'text') node.textContent = v;
        else node.setAttribute(k, String(v));
      }
    }
    if (children) {
      for (var c = 0; c < children.length; c++) {
        var child = children[c];
        if (!child) continue;
        if (typeof child === 'string') node.appendChild(document.createTextNode(child));
        else node.appendChild(child);
      }
    }
    return node;
  }

  function createPlatformButton(id, label, cls, baseUrl) {
    if (id) {
      return el('a', {
        className: 'quiz-platform-btn ' + cls,
        href: baseUrl + id,
        target: '_blank',
        rel: 'noopener noreferrer',
        text: label
      });
    }
    return el('span', {
      className: 'quiz-platform-btn is-off',
      'aria-disabled': 'true',
      text: label + ' قريبًا'
    });
  }

  function formatCount(n) {
    return Number(n || 0).toLocaleString('en-US');
  }

  function formatCoursesLabel(n) {
    var num = Number(n || 0);
    if (num === 1) return 'مقرر واحد';
    if (num === 2) return 'مقرران';
    var mod100 = num % 100;
    if (mod100 >= 3 && mod100 <= 10) return formatCount(num) + ' مقررات';
    return formatCount(num) + ' مقررًا';
  }

  function formatQuizzesLabel(n) {
    var num = Number(n || 0);
    if (num === 1) return 'مسابقة واحدة';
    if (num === 2) return 'مسابقتان';
    var mod100 = num % 100;
    if (mod100 >= 3 && mod100 <= 10) return formatCount(num) + ' مسابقات';
    return formatCount(num) + ' مسابقة';
  }

  document.addEventListener('DOMContentLoaded', function () {
    /* 1. تهيئة الوضع الليلي وقائمة الجوال الموحدة */
    var themeBtn = document.getElementById('themeToggle');
    if (themeBtn) {
      themeBtn.addEventListener('click', function () {
        var isDark = document.documentElement.classList.toggle('dark');
        try {
          localStorage.setItem('saleh_theme', isDark ? 'dark' : 'light');
        } catch (e) {}
      });
    }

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
      var mLinks = mobileMenu.querySelectorAll('a');
      for (var m = 0; m < mLinks.length; m++) {
        mLinks[m].addEventListener('click', closeMobileMenu);
      }
      document.addEventListener('keydown', function (ev) {
        if (ev.key === 'Escape') closeMobileMenu();
      });
    }

    /* 2. عناصر التحكم في صفحة الفهرس */
    var qInput = document.getElementById('q');
    var clearSearchBtn = document.getElementById('clearQuizSearch');
    var gradeSelect = document.getElementById('grade');
    var courseSelect = document.getElementById('course');
    var countEl = document.getElementById('count');
    var listEl = document.getElementById('list');
    var jumpNavEl = document.getElementById('levelJumpNav');
    var toggleAllBtn = document.getElementById('toggleAllCoursesBtn');
    var resetBtn = document.getElementById('resetQuizFiltersBtn');

    if (!listEl || !qInput || !gradeSelect || !courseSelect || !countEl) return;

    /* 3. تجميع البيانات حسب المستوى ثم المقرر مع ترتيب الدروس برقم الدرس */
    var itemsByGrade = {};
    var coursesByGrade = {};
    var allCoursesSet = {};

    for (var i = 0; i < RAW_DATA.length; i++) {
      var row = RAW_DATA[i];
      var gId = row[0];
      var title = row[1];
      var course = row[2];
      var kahootId = row[3];
      var blooketId = row[4];
      var gimkitId = row[5];

      if (!itemsByGrade[gId]) {
        itemsByGrade[gId] = {};
        coursesByGrade[gId] = [];
      }
      if (!itemsByGrade[gId][course]) {
        itemsByGrade[gId][course] = [];
        coursesByGrade[gId].push(course);
      }
      allCoursesSet[course] = true;

      itemsByGrade[gId][course].push({
        grade: gId,
        title: title,
        course: course,
        kahoot: kahootId,
        blooket: blooketId,
        gimkit: gimkitId,
        normTitle: normalizeForSearch(title),
        normCourse: normalizeForSearch(course),
        sortKey: extractLessonSortKey(title, i)
      });
    }

    var allCoursesSorted = Object.keys(allCoursesSet).sort(compareCourses);

    /* تعبئة قائمة الصفوف (تصاعدياً شاملاً المسار الثانوي) */
    for (var gi = 0; gi < LEVELS.length; gi++) {
      var lvl = LEVELS[gi];
      var hasQuizzes = Boolean(coursesByGrade[lvl.id] && coursesByGrade[lvl.id].length);
      var opt = el('option', {
        value: String(lvl.id),
        text: hasQuizzes ? lvl.name : lvl.name + ' (قريبًا)'
      });
      gradeSelect.appendChild(opt);
    }

    function populateCourseOptions(selectedGradeVal) {
      var prevCourse = courseSelect.value;
      courseSelect.textContent = '';
      courseSelect.appendChild(el('option', { value: '', text: 'كل المقررات' }));

      var listToUse = allCoursesSorted;
      if (selectedGradeVal) {
        var gNum = parseInt(selectedGradeVal, 10);
        listToUse = coursesByGrade[gNum] ? coursesByGrade[gNum].slice().sort(compareCourses) : [];
      }

      var stillExists = false;
      for (var k = 0; k < listToUse.length; k++) {
        var cName = listToUse[k];
        if (cName === prevCourse) stillExists = true;
        courseSelect.appendChild(el('option', { value: cName, text: cName }));
      }
      courseSelect.value = stillExists ? prevCourse : '';
      courseSelect.disabled = Boolean(selectedGradeVal && listToUse.length === 0);
    }

    populateCourseOptions('');

    /* 4. بناء الشجرة الهرمية كاملة في DOM مرة واحدة لأداء فوري */
    var levelRecords = [];
    var allCourseDetails = [];
    var expandAllState = false;
    var firstNonEmptyCourseOpened = false;

    var treeFrag = document.createDocumentFragment();
    var jumpFrag = document.createDocumentFragment();

    for (var lIdx = 0; lIdx < LEVELS.length; lIdx++) {
      var levelMeta = LEVELS[lIdx];
      var gradeCourses = coursesByGrade[levelMeta.id]
        ? coursesByGrade[levelMeta.id].slice().sort(compareCourses)
        : [];
      var isLevelEmpty = gradeCourses.length === 0;

      var toneClass = levelMeta.stage === 'primary'
        ? 'tone-emerald'
        : (levelMeta.stage === 'intermediate' ? 'tone-ochre' : 'tone-terracotta');

      /* زر انتقال سريع للمستوى */
      (function (targetId, meta, emptyFlag) {
        var jumpBtn = el('a', {
          href: '#' + targetId,
          className: 'level-jump-chip' + (emptyFlag ? ' is-soon' : ''),
          text: emptyFlag ? meta.shortName + ' (قريبًا)' : meta.shortName
        });
        jumpFrag.appendChild(jumpBtn);
      })('level-' + levelMeta.id, levelMeta, isLevelEmpty);

      var levelCountBadge = el('span', {
        className: 'level-count-badge ' + (isLevelEmpty ? 'tag-neutral' : toneClass),
        text: isLevelEmpty ? 'قريبًا' : ''
      });

      var levelSummary = el('summary', { className: 'quiz-level-summary' }, [
        el('div', { className: 'quiz-level-title-wrap' }, [
          el('span', { className: 'tag-chip ' + toneClass, text: levelMeta.stageLabel }),
          el('h2', { className: 'quiz-level-heading', text: levelMeta.name })
        ]),
        el('div', { className: 'quiz-level-meta' }, [
          levelCountBadge,
          el('span', { className: 'summary-chevron', 'aria-hidden': 'true', text: '▾' })
        ])
      ]);

      var levelBody = el('div', { className: 'quiz-level-body' });
      var levelDetails = el('details', {
        id: 'level-' + levelMeta.id,
        className: 'quiz-level-block stage-' + levelMeta.stage,
        open: 'open'
      }, [levelSummary, levelBody]);

      var courseRecords = [];
      var totalInLevel = 0;

      if (isLevelEmpty) {
        if (levelMeta.branches && levelMeta.branches.length) {
          var branchesGrid = el('div', { className: 'secondary-branches-grid' });
          for (var bi = 0; bi < levelMeta.branches.length; bi++) {
            branchesGrid.appendChild(
              el('div', { className: 'secondary-branch-card' }, [
                el('span', { className: 'secondary-branch-name', text: levelMeta.branches[bi] }),
                el('span', { className: 'soon-pill', text: 'قريبًا' })
              ])
            );
          }
          levelBody.appendChild(branchesGrid);
        } else {
          levelBody.appendChild(
            el('div', { className: 'empty-level-soon' }, [
              el('span', { className: 'soon-pill', text: 'قريبًا' })
            ])
          );
        }
      } else {
        for (var cIdx = 0; cIdx < gradeCourses.length; cIdx++) {
          var courseName = gradeCourses[cIdx];
          var sortedQuizzes = itemsByGrade[levelMeta.id][courseName].slice().sort(compareQuizItems);
          totalInLevel += sortedQuizzes.length;

          var courseCountBadge = el('span', {
            className: 'course-count-pill',
            text: formatQuizzesLabel(sortedQuizzes.length)
          });

          var courseSummary = el('summary', { className: 'quiz-course-summary' }, [
            el('div', { className: 'quiz-course-name-wrap' }, [
              el('span', { className: 'course-folder-dot ' + toneClass, 'aria-hidden': 'true' }),
              el('h3', { className: 'quiz-course-heading', text: courseName })
            ]),
            el('div', { className: 'quiz-course-meta' }, [
              courseCountBadge,
              el('span', { className: 'summary-chevron', 'aria-hidden': 'true', text: '▾' })
            ])
          ]);

          var cardsContainer = el('div', { className: 'quiz-cards-list' });
          var itemRecords = [];

          for (var qi = 0; qi < sortedQuizzes.length; qi++) {
            var qItem = sortedQuizzes[qi];
            var cardEl = el('article', { className: 'quiz-card' }, [
              el('div', { className: 'quiz-card-top' }, [
                el('span', { className: 'quiz-grade-badge', text: levelMeta.name }),
                el('span', { className: 'quiz-course-badge', text: qItem.course })
              ]),
              el('div', { className: 'quiz-card-title', text: qItem.title }),
              el('div', { className: 'quiz-card-btns' }, [
                createPlatformButton(qItem.kahoot, 'Kahoot', 'is-kahoot', KAHOOT_BASE),
                createPlatformButton(qItem.blooket, 'Blooket', 'is-blooket', BLOOKET_BASE),
                createPlatformButton(qItem.gimkit, 'Gimkit', 'is-gimkit', GIMKIT_BASE)
              ])
            ]);
            cardsContainer.appendChild(cardEl);
            itemRecords.push({
              data: qItem,
              cardEl: cardEl
            });
          }

          var shouldOpenInitially = !firstNonEmptyCourseOpened;
          if (shouldOpenInitially) firstNonEmptyCourseOpened = true;

          var courseDetails = el('details', {
            className: 'quiz-course-block',
            open: shouldOpenInitially ? 'open' : null
          }, [courseSummary, cardsContainer]);

          allCourseDetails.push(courseDetails);
          levelBody.appendChild(courseDetails);

          courseRecords.push({
            courseName: courseName,
            totalCount: sortedQuizzes.length,
            detailsEl: courseDetails,
            countBadgeEl: courseCountBadge,
            defaultOpen: shouldOpenInitially,
            items: itemRecords
          });
        }

        levelCountBadge.textContent =
          formatCoursesLabel(gradeCourses.length) + ' • ' + formatQuizzesLabel(totalInLevel);
      }

      treeFrag.appendChild(levelDetails);
      levelRecords.push({
        meta: levelMeta,
        isEmpty: isLevelEmpty,
        totalCourses: gradeCourses.length,
        totalQuizzes: totalInLevel,
        detailsEl: levelDetails,
        countBadgeEl: levelCountBadge,
        courses: courseRecords
      });
    }

    var noMatchBox = el('div', { className: 'empty-state hidden', id: 'noQuizzesMatch' }, [
      el('p', { className: 'empty-title', text: 'لا توجد مسابقات مطابقة لبحثك الحالي' }),
      el('p', { className: 'empty-sub', text: 'جرّب البحث بكلمة أقصر أو تغيير الصف والمقرر، أو إعادة ضبط التصفية.' })
    ]);

    listEl.appendChild(treeFrag);
    listEl.appendChild(noMatchBox);
    if (jumpNavEl) jumpNavEl.appendChild(jumpFrag);

    /* 5. التصفية والبحث الفوري دون إعادة بناء DOM */
    function applyFilters() {
      var rawTerm = qInput.value.trim();
      var normTerm = normalizeForSearch(rawTerm);
      var selectedGrade = gradeSelect.value;
      var selectedCourse = courseSelect.value;
      var hasActiveFilter = Boolean(rawTerm || selectedGrade || selectedCourse);

      if (clearSearchBtn) clearSearchBtn.classList.toggle('hidden', !rawTerm);
      if (resetBtn) resetBtn.classList.toggle('hidden', !hasActiveFilter);

      var matchedQuizzesTotal = 0;
      var matchedCoursesTotal = 0;
      var visibleLevelsCount = 0;

      for (var l = 0; l < levelRecords.length; l++) {
        var lvlRec = levelRecords[l];
        var gradeMatches = !selectedGrade || String(lvlRec.meta.id) === selectedGrade;

        if (!gradeMatches) {
          lvlRec.detailsEl.classList.add('hidden');
          continue;
        }

        /* المستويات الفارغة (كالمسار الثانوي) تظهر «قريبًا» عند استعراض الكل أو اختيارها */
        if (lvlRec.isEmpty) {
          var hideEmptyDuringSearch = Boolean(rawTerm || selectedCourse);
          lvlRec.detailsEl.classList.toggle('hidden', hideEmptyDuringSearch);
          if (!hideEmptyDuringSearch) {
            lvlRec.detailsEl.open = true;
            visibleLevelsCount++;
          }
          continue;
        }

        var levelMatchedQuizzes = 0;
        var levelMatchedCourses = 0;

        for (var c = 0; c < lvlRec.courses.length; c++) {
          var cRec = lvlRec.courses[c];
          if (selectedCourse && cRec.courseName !== selectedCourse) {
            cRec.detailsEl.classList.add('hidden');
            continue;
          }

          var courseMatchedCount = 0;
          for (var q = 0; q < cRec.items.length; q++) {
            var itemRec = cRec.items[q];
            var qData = itemRec.data;
            var textMatches =
              !rawTerm ||
              qData.title.indexOf(rawTerm) !== -1 ||
              qData.course.indexOf(rawTerm) !== -1 ||
              (normTerm && (qData.normTitle.indexOf(normTerm) !== -1 || qData.normCourse.indexOf(normTerm) !== -1));

            if (textMatches) {
              itemRec.cardEl.classList.remove('hidden');
              courseMatchedCount++;
            } else {
              itemRec.cardEl.classList.add('hidden');
            }
          }

          if (courseMatchedCount > 0) {
            cRec.detailsEl.classList.remove('hidden');
            cRec.countBadgeEl.textContent = formatQuizzesLabel(courseMatchedCount);
            levelMatchedQuizzes += courseMatchedCount;
            levelMatchedCourses++;

            if (hasActiveFilter) {
              cRec.detailsEl.open = true;
            } else {
              cRec.detailsEl.open = expandAllState || cRec.defaultOpen;
            }
          } else {
            cRec.detailsEl.classList.add('hidden');
          }
        }

        if (levelMatchedQuizzes > 0) {
          lvlRec.detailsEl.classList.remove('hidden');
          lvlRec.detailsEl.open = true;
          lvlRec.countBadgeEl.textContent =
            formatCoursesLabel(levelMatchedCourses) + ' • ' + formatQuizzesLabel(levelMatchedQuizzes);
          matchedQuizzesTotal += levelMatchedQuizzes;
          matchedCoursesTotal += levelMatchedCourses;
          visibleLevelsCount++;
        } else {
          lvlRec.detailsEl.classList.add('hidden');
        }
      }

      /* تحديث شريط عدد النتائج */
      var chosenLevelMeta = selectedGrade ? LEVEL_BY_ID[parseInt(selectedGrade, 10)] : null;
      if (chosenLevelMeta && coursesByGrade[chosenLevelMeta.id] === undefined && !rawTerm && !selectedCourse) {
        countEl.textContent = chosenLevelMeta.name + ': قريبًا (فروع المسار الثانوي قيد الإعداد)';
        noMatchBox.classList.add('hidden');
      } else if (!hasActiveFilter) {
        countEl.textContent =
          'عدد المسابقات الظاهرة في الفهرس: ' +
          formatQuizzesLabel(matchedQuizzesTotal) +
          ' موزعة على ' +
          formatCoursesLabel(matchedCoursesTotal);
        noMatchBox.classList.add('hidden');
      } else {
        countEl.textContent = 'عدد النتائج: ' + formatQuizzesLabel(matchedQuizzesTotal);
        noMatchBox.classList.toggle('hidden', matchedQuizzesTotal > 0 || visibleLevelsCount > 0);
      }
    }

    /* 6. ربط الأحداث */
    qInput.addEventListener('input', applyFilters);

    gradeSelect.addEventListener('change', function () {
      populateCourseOptions(gradeSelect.value);
      applyFilters();
    });

    courseSelect.addEventListener('change', applyFilters);

    if (clearSearchBtn) {
      clearSearchBtn.addEventListener('click', function () {
        qInput.value = '';
        qInput.focus();
        applyFilters();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        qInput.value = '';
        gradeSelect.value = '';
        populateCourseOptions('');
        courseSelect.value = '';
        applyFilters();
      });
    }

    if (toggleAllBtn) {
      toggleAllBtn.addEventListener('click', function () {
        expandAllState = !expandAllState;
        for (var i = 0; i < allCourseDetails.length; i++) {
          if (!allCourseDetails[i].classList.contains('hidden')) {
            allCourseDetails[i].open = expandAllState;
          }
        }
        toggleAllBtn.textContent = expandAllState ? 'طي جميع المقررات' : 'فتح جميع المقررات';
      });
    }

    applyFilters();
  });
})();
