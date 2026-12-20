# Vercel — النشر ينفذه صاحب الموقع فقط

المجلد الأساسي `portfolio`. الريبو الموجود `Nooraldeen2003/portfolio`؛ لا تنشئ GitHub repo جديدًا.

## الملفات

- `../vercel.json`: إعدادات بناء مصدر Astro، تحويل الروابط القديمة وHeaders الأمان.
- `ready/.vercel/output/`: حزمة static جاهزة محليًا بعد `npm run prepare:vercel`، حسب Build Output API v3.
- `portfolio-vercel-ready.zip`: إن وجد، نسخة مضغوطة محلية من `ready`. فك ضغطها قبل CLI؛ هذه ليست طريقة رفع ZIP مباشرة داخل Vercel Dashboard.

`ready` لا يحتوي على الملاحظات الخاصة أو ملفات بيئة أو node_modules أو مصدر المشروع؛ يحتوي HTML/CSS/JS والصور والـCV العامة اللازمة للموقع.

## أنت تنشر الحزمة الجاهزة

1. افتح Terminal داخل `portfolio/vercel/ready` أو المجلد الناتج عن فك ضغط ZIP.
2. استخدم Vercel CLI من حسابك، وسجّل الدخول بنفسك إن طُلب منك. لا ترسل توكن أو كلمة سر لأي شخص.
3. هذا الأمر **تنفذه أنت فقط عندما تقرر النشر**:

```sh
vercel --prebuilt --prod
```

4. اختر الفريق والحساب الصحيحين، ثم مشروع Portfolio الموجود على Vercel إن وُجد، أو أنشئ **مشروع Vercel** باسم `portfolio` إن لم يوجد. هذا ليس GitHub repo جديدًا. التحضير لم ينفذ هذه الخيارات.
5. اختبر الصفحات الداخلية مباشرة وبعد Refresh، الصور، الـCV والشهادة والروابط وصفحة 404، ثم تحقق من HTTPS وHeaders على الموقع الفعلي.

لو CLI غير مثبت، اتبع [تعليماته الرسمية](https://vercel.com/docs/cli) أولًا. التحضير لا يثبت CLI عالميًا ولا يسجل الدخول ولا ينشر.

## استيراد مصدر GitHub كبديل

اختر الريبو الموجود في Vercel. Root Directory هو **جذر الريبو**، وليس `src` أو `public` أو `vercel`. Framework `Astro`، Install `npm ci`، Build `npm run build`، Output `dist`، Node `24.x`.

`git.deploymentEnabled: false` يمنع النشر التلقائي عند Push التزامًا بطلبك. يمكنك تفعيله لاحقًا عندما تختار أنت الأتمتة، أو الاستمرار بالنشر اليدوي. لا تفترض أن Push الحالي نشر الموقع على Vercel.

## الدومين والفهرسة

عند تحديد الدومين، اضبط `PUBLIC_SITE_URL` على أصله الكامل مثل `https://your-domain.example` ثم أعد البناء؛ لا تستخدم المثال حرفيًا. لا نضع canonical وهميًا لحزمة محلية بدون دومين. البناء على Vercel يستطيع استخدام `VERCEL_PROJECT_PRODUCTION_URL` تلقائيًا.

`prepare:vercel` يسمح بفهرسة الصفحات العامة. المعاينة المحلية تبقى `noindex`، وصفحتا Playground و404 تبقيان غير مفهرستين. الصور والـCV تصبح عامة عندما تنشر أنت الحزمة؛ الملاحظات الخاصة مستثناة.

## إعادة تجهيز الحزمة

من جذر `portfolio`:

```sh
npm ci
npm run check
npm run prepare:vercel
node scripts/verify-vercel.mjs
```

السكريبت يعيد توليد `vercel/ready` فقط، لا مصدر المشروع. الحزمة وZIP محليان ومتجاهلان في Git؛ المولد والإعدادات موجودان بالريبو لإعادة إنشائهما.

## النسخة القديمة وGitHub Pages

القديم محفوظ بفرع `codex/legacy-portfolio-461e130` وتاريخ Git وZIP محلي مستقل. لم نغيّر إعدادات GitHub Pages ولم ننشئ له workflow نشر. Astro يحتاج بناءً، لذلك رفع مصدره لا يجعل GitHub Pages القديم يعرض النسخة الجديدة تلقائيًا. استخدم رابط Vercel الذي تنشره أنت، أو فرع الأرشيف عند الحاجة للقديم.

المراجع: [Astro static](https://vercel.com/docs/frameworks/frontend/astro#static-rendering)، [Build Output API](https://vercel.com/docs/build-output-api)، [Git deployment controls](https://vercel.com/docs/project-configuration/git-configuration).
