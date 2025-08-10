# لعبة الموقع - Phaser 3 + Capacitor

## تشغيل على المتصفح
1. افتح `index.html` مباشرة في المتصفح.

## رفع على GitHub Pages
1. أنشئ مستودع جديد على GitHub.
2. ارفع جميع ملفات المشروع إليه.
3. من الإعدادات → Pages → اختر الفرع الرئيسي.
4. احصل على رابط اللعبة.

## تحويل لتطبيق جوال (Android/iOS)
1. ثبت Capacitor: `npm install @capacitor/core @capacitor/cli`
2. `npx cap init appName app.id`
3. `npx cap add android` أو `npx cap add ios`
4. `npx cap copy` ثم `npx cap open android` أو `ios`.
