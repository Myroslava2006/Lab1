# LR12 — React Hook Form + Zod + Sonner

Готові файли під тему **бібліотека / книги**.

## Обовʼязково встановити залежності

```bash
npm install react-hook-form @hookform/resolvers sonner
```

## Додати Toaster в `app/layout.js`

Угорі файлу:

```js
import { Toaster } from 'sonner'
```

У самому низу `<body>`, після провайдерів/контенту:

```jsx
<Toaster richColors position="top-right" />
```

## GitHub

```bash
git checkout -b LR12
git add .
git commit -m "feat(week-12): RHF + Zod + Sonner для всіх форм"
git push -u origin LR12
```
