# LR11 ready files — бібліотека / книги

Скопіюй папки `app`, `components`, `lib` у свій Next.js проєкт.

Важливо:
1. У `lib/models/Book.js` треба додати cascade hook з файлу `lib/models/Book_CASCADE_FRAGMENT.js` перед `export default`.
2. Якщо твоя модель книги має тільки `name`, код працюватиме. Якщо має `title`, теж працюватиме.
3. Переконайся, що вже є файли з попередніх тижнів: `lib/db.js`, `lib/auth.js`, `lib/authorize.js`, `lib/sanitize.js`, `lib/models/User.js`.
4. Запусти `/api/seed`, потім перевір `/dashboard/orders`.

Команди для GitHub:
```bash
git checkout -b LR11
git add .
git commit -m "feat: add Order and OrderItem relations"
git push -u origin LR11
```

Якщо `origin` не підключений:
```bash
git remote add origin https://github.com/Myroslava2006/Lab1.git
git push -u origin LR11
```
