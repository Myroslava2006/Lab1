# LR6 — API Routes в Next.js

Тема адаптована під бібліотеку / книги.

## Що є у файлах

- `app/api/test/route.js` — тестовий API route
- `app/api/books/route.js` — GET список книг, POST створення книги
- `app/api/books/[id]/route.js` — GET, PUT, DELETE для однієї книги
- `lib/books.js` — in-memory дані та CRUD функції
- `app/dashboard/books/page.js` — список книг через fetch
- `app/dashboard/books/[id]/page.js` — деталі книги через API
- `app/dashboard/books/new/page.js` — форма створення книги через POST
- `components/BookActions.jsx` — видалення книги через DELETE

## Як вставити в проєкт

1. Розархівуй ZIP.
2. Скопіюй папки `app`, `lib`, `components` у корінь свого Next.js проєкту `LR6`.
3. Погодься на заміну файлів.
4. Запусти:

```bash
npm run dev
```

## Перевірка

- http://localhost:3000/api/test
- http://localhost:3000/api/books
- http://localhost:3000/api/books?category=Роман
- http://localhost:3000/api/books?search=кобзар
- http://localhost:3000/api/books/1
- http://localhost:3000/dashboard/books
- http://localhost:3000/dashboard/books/new

## GitHub

```bash
git checkout -b LR6
git add .
git commit -m "LR6: API Routes, CRUD endpoints, dashboard fetch integration"
git push -u origin LR6
```
