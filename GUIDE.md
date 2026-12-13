# إزاي تتعامل مع المشروع

## 1. شغّله على جهازك

```bash
npm ci       # مرة واحدة: تنزيل المكتبات
npm start    # يفتح الموقع على http://localhost:5173
```

سيبه شغال وعدّل في الملفات، الصفحة بتتحدث لوحدها. للإيقاف: `Ctrl + C`.

## 2. كل حاجة فين

| عايز تغيّر | الملف |
| --- | --- |
| المنطق (إضافة، حذف، فلترة) | `src/tasks.js` |
| اختبارات المنطق | `src/tasks.test.js` |
| شكل الصفحة (العناصر والأزرار) | `src/App.jsx` |
| الألوان والمقاسات | `src/style.css` |
| الحفظ في المتصفح | `src/storage.js` |

## 3. الـ functions الموجودة

| الـ function | بتعمل إيه |
| --- | --- |
| `addTask` | تضيف مهمة |
| `toggleTask` | تعلّمها خلصت أو لأ |
| `editTask` | تغيّر الاسم |
| `removeTask` | تحذف مهمة |
| `filterTasks` | الكل / الشغالة / الخلصانة |
| `clearDone` | تمسح الخلصانة |
| `countLeft` | عدد الباقي |
| `progress` | نسبة الإنجاز |

مفيش واحدة فيهم بتعدّل القائمة القديمة: كل واحدة ترجّع قائمة جديدة (`map` و `filter`)، وكده React بيعرف إن فيه تغيير.

## 4. مثال: ضيف function بنفسك (علّم الكل خلصان)

**أ.** في آخر `src/tasks.js`:

```js
export function completeAll(tasks) {
  return tasks.map((task) => ({ ...task, done: true }));
}
```

**ب.** في `src/tasks.test.js` ضيف `completeAll` للـ import، وضيف جوه `describe`:

```js
it('completes every task', () => {
  expect(countLeft(completeAll(sample))).toBe(0);
});
```

**ج.** في `src/App.jsx` ضيف `completeAll` للـ import، وجنب زرار `Clear done`:

```jsx
<button type="button" onClick={() => setTasks(completeAll(tasks))}>Complete all</button>
```

## 5. مثال CSS

في `src/style.css` غيّر `--primary: #2563eb;` إلى `--primary: #7c3aed;` وشوف الأزرار بقت بنفسجي.

## 6. ارفع التعديل (وهنا الـ CI/CD بيشتغل)

```bash
npm test
npm run lint
git add -A
git commit -m "Describe your change"
git push
```

بعد الـ push افتح تبويب **Actions** في الريبو. لو كل حاجة خضرا، الموقع بيتحدث خلال دقيقة أو اتنين. لو فيه اختبار فشل، النشر مش هيحصل والموقع القديم يفضل شغال.
