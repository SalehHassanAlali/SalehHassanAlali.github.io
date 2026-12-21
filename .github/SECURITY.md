# سياسة الأمان والإفصاح المسؤول عن الثغرات | Security Policy

تلتزم **بوابة المعلم صالح العلي التعليمية** (`SalehHassanAlali.github.io`) بتطبيق أعلى معايير الأمان وحماية خصوصية الطلاب وأولياء الأمور والمعلمين، بما يتوافق مع سياسات الإفصاح المنسّق عن الثغرات المعتمدة في GitHub (**GitHub Coordinated Vulnerability Disclosure**).

---

## 1. النسخ والنطاقات المشمولة بالدعم الأمني (Supported Versions & Scope)

تُطبَّق التحديثات والمعالجات الأمنية بشكل مستمر على الفرع الرئيسي الحي المنشور عبر GitHub Pages:

| النطاق / الفرع | الحالة | الدعم الأمني |
| :--- | :---: | :---: |
| الفرع الرئيسي `main` (`https://salehhassanalali.github.io/`) | الإنتاج الحي (Production) | مدعوم بالكامل ✅ |
| الفروع التطويرية المؤقتة | تطوير داخلي | غير مشمولة |

### النطاق المشمول بالفحص (In-Scope)
* ثغرات البرمجة النصية العابرة للمواقع (`XSS` / `DOM XSS`) أو تجاوز سياسة أمن المحتوى (`Content-Security-Policy`).
* ثغرات حقن الروابط أو اختطاف النوافذ (`Open Redirect` / `Reverse Tabnabbing`).
* أي تسريب غير مقصود لبيانات حساسة أو مفاتيح وصول أو بيانات وصفية (`EXIF / PII`).
* مشكلات الخصوصية المتعلقة بتضمين المحتوى التعليمي الخارجي.

### خارج النطاق (Out-of-Scope)
* البنية التحتية الأساسية لمنصة **GitHub Pages** أو **YouTube** (يُبلَّغ عنها مباشرة لمزوّدي الخدمة المعنيين).
* هجمات حجب الخدمة (`DoS / DDoS`) أو الفحص الآلي الكثيف المخالف لسياسات الاستخدام المقبول في GitHub (`GitHub Acceptable Use Policies`).
* تقارير غياب ترويسات HTTP الخادمية غير القابلة للتخصيص على استضافة GitHub Pages الثابتة (مثل `X-Frame-Options` الخادمية)، حيث يعتمد الموقع سياسة `Content-Security-Policy` الصارمة المعتمدة.

---

## 2. آلية الإبلاغ السري عن الثغرات (Reporting a Vulnerability)

**يرجى عدم فتح تذكرة عامة (Public Issue) أو مناقشة علنية عند اكتشاف أي ثغرة أمنية محتملة.**

وفّرنا قناة **الإبلاغ السري المباشر عبر GitHub (Private Vulnerability Reporting)** لضمان سرية البلاغ وحماية المستخدمين ريثما تُعالَج المشكلة:

1. انتقل إلى تبويب **Security** في المستودع عبر الرابط المباشر:  
   https://github.com/SalehHassanAlali/SalehHassanAlali.github.io/security/advisories/new
2. انقر على **Report a vulnerability** لفتح نموذج البلاغ المشفّر والخاص مع مالك المستودع فقط.
3. أرفق في بلاغك وصفاً واضحاً للمشكلة، وخطوات إعادة الإنتاج (Steps to Reproduce)، والأثر الأمني المتوقع.

### الجدول الزمني للاستجابة (Response SLA)
* **تأكيد استلام البلاغ:** خلال **48 إلى 72 ساعة**.
* **التقييم الفني وتحديد الأولوية:** خلال **5 أيام عمل**.
* **إصدار المعالجة الأمنية والنشر:** خلال **7 إلى 14 يوماً** بحسب درجة الخطورة، مع التنسيق مع المُبلِّغ لنشر تنبيه أمني رسمي (`GitHub Security Advisory`) عند الحاجة.

---

## 3. قواعد السلوك والملاذ الآمن للباحثين (Safe Harbor & GitHub Policy Compliance)

نرحّب بالباحثين الأمنيين الملتزمين بالأخلاقيات المهنية وبسياسات GitHub الرسمية:
* إجراء الاختبارات بحسن نية دون الإضرار بتوافر الخدمة أو تجربة المتعلمين.
* عدم محاولة الوصول إلى حسابات أو بيانات لا تخص الباحث، والامتناع عن أي هندسة اجتماعية أو بريد مزعج.
* الالتزام بعدم الإفصاح العلني عن تفاصيل الثغرة قبل إتمام المعالجة الرسمية.

---

## English Summary — Security Policy

**SalehHassanAlali.github.io** follows GitHub's **Coordinated Vulnerability Disclosure (CVD)** guidelines and Acceptable Use Policies.

* **Supported Version:** Only the live `main` branch deployed at `https://salehhassanalali.github.io/` is actively supported.
* **How to Report Privately:** Do **not** open public GitHub Issues or Pull Requests for security findings. Please submit reports confidentially using GitHub's **Private Vulnerability Reporting** form:  
  https://github.com/SalehHassanAlali/SalehHassanAlali.github.io/security/advisories/new
* **Response Timeline:** Initial acknowledgment within **48–72 hours**, triage within **5 business days**, and remediation targeting **7–14 days** depending on severity.
* **Good-Faith Research:** Testing must comply with [GitHub Acceptable Use Policies](https://docs.github.com/en/site-policy/acceptable-use-policies) and avoid service disruption, automated spam, or social engineering.
