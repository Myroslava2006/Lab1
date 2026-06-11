# Що зроблено для LR13

- Додано `.env.local.example` з усіма потрібними змінними.
- Налаштовано `next.config.mjs` для `next/image` та Unsplash.
- Додано hero-секцію на головну через `<Image fill priority sizes="100vw" />`.
- Розширено metadata в `app/layout.js`: title template, OpenGraph, Twitter Cards.
- Додано `public/og-image.svg` 1200×630.
- Додано `app/robots.js` та `app/sitemap.js`.
- Оновлено `README.md` під production/deploy.

## Після копіювання файлів

```bash
git checkout -b LR13
git add .
git commit -m "Week 13: production-ready deployment setup"
git push -u origin LR13
```

Потім роби deploy на Vercel і додай env variables.
