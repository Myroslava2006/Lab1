# LR7 — MongoDB + Mongoose для теми «Бібліотека»

Ці файли адаптовані під `/api/books` і `/dashboard/books`.

## Як підключити

1. Розархівуй ZIP.
2. Скопіюй папки `app`, `components`, `lib` у корінь свого Next.js проєкту з заміною файлів.
3. Встанови Mongoose:

```bash
npm install mongoose
```

4. Створи файл `.env.local` у корені проєкту поруч із `package.json`:

```env
MONGODB_URI=mongodb+srv://student:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/library?retryWrites=true&w=majority
```

5. Перевір, що `.env.local` НЕ потрапляє в Git. У `.gitignore` має бути:

```gitignore
.env*.local
```

6. Перезапусти сервер:

```bash
npm run dev
```

7. Відкрий у браузері:

- `http://localhost:3000/api/test` — перевірка MongoDB
- `http://localhost:3000/api/seed` — наповнення бази книгами
- `http://localhost:3000/api/books` — список книг з MongoDB
- `http://localhost:3000/dashboard/books` — dashboard

## GitHub

```bash
git checkout -b LR7
git add .
git commit -m "LR7: MongoDB connection, Mongoose model, CRUD with database"
git push -u origin LR7
```

Якщо гілка LR7 вже існує:

```bash
git checkout LR7
git add .
git commit -m "LR7: MongoDB connection, Mongoose model, CRUD with database"
git push
```
