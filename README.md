# Library App

Library App — full-stack застосунок онлайн-бібліотеки для керування книгами, користувачами та замовленнями.

> **Демо:** _додайте посилання на Vercel після деплою_

## Скріншоти

_Додайте 3–5 скріншотів основних сторінок: головна, dashboard, форма, деталі замовлення._

## Можливості

- 🔐 Аутентифікація — реєстрація, логін, logout через NextAuth.js
- 👥 RBAC — ролі admin/user з розмежуванням доступу
- 📚 CRUD книг з валідацією
- 🛒 Замовлення зі зв'язками 1-to-many та many-to-many
- 🎨 Форми — React Hook Form + Zod + Sonner
- 🛡 Безпека — серверна валідація, санітизація, security headers
- 🚀 Production-ready — next/image, metadata, robots.txt, sitemap.xml

## Технологічний стек

- **Frontend:** Next.js App Router, React, Tailwind CSS
- **Backend:** Next.js API Routes, NextAuth.js, bcrypt
- **База даних:** MongoDB Atlas + Mongoose
- **Форми:** React Hook Form + Zod
- **UI feedback:** Sonner
- **Деплой:** Vercel + GitHub

## Локальний запуск

```bash
git clone https://github.com/Myroslava2006/Lab1.git
cd Lab1
npm install
cp .env.local.example .env.local
npm run dev
```

## Змінні середовища

| Змінна | Опис |
|--------|------|
| `MONGODB_URI` | Connection string з MongoDB Atlas |
| `NEXTAUTH_SECRET` | Згенерувати: `openssl rand -base64 32` |
| `NEXTAUTH_URL` | URL застосунку локально або на Vercel |
| `NEXT_PUBLIC_SITE_URL` | URL для metadata, sitemap, robots |

## Деплой на Vercel

1. Push код на GitHub.
2. Vercel → Add New Project → Import репозиторію.
3. Додайте змінні з `.env.local.example`.
4. Deploy.
5. Оновіть `NEXTAUTH_URL` і `NEXT_PUBLIC_SITE_URL` на Vercel URL.
6. Redeploy.
