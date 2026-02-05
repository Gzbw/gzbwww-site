```markdown
# Personal Portfolio Website

A dark-themed, minimal portfolio website built with Next.js 14 (App Router), TailwindCSS, and Framer Motion.

## Features

- Dark, premium design with rain/droplet animations
- Responsive layout with smooth animations
- Portfolio showcase
- MDX-based blog
- PC Setup page
- Contact/Social links

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser.

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- TailwindCSS
- Framer Motion
- MDX

**Как добавлять новые посты в блог**

- **Шаг 1 — Создайте файл:** в корне проекта положите MDX-файл в папку `content/blog`. Рекомендованное имя файла: `YYYY-MM-DD-slug.mdx` или `slug.mdx`.
- **Шаг 2 — Frontmatter:** в начале файла добавьте YAML-frontmatter. Минимум (пример):

```yaml
---
title: "Заголовок поста"
date: "2026-02-05"
description: "Короткое описание для превью"
readTime: "4 min read"
tags: ["nextjs", "mdx"]
slug: "slug-posta"
---
```

- **Шаг 3 — Пишите в Obsidian:** откройте папку `content/blog` как vault или используйте синхронизацию/плагин (например, Obsidian Git) — Obsidian редактирует обычные Markdown-файлы, совместимые с MDX (без JSX-компонентов в редакторе). Сохраняйте файл с расширением `.mdx`.
- **Шаг 4 — Предпросмотр локально:** запустите локальный сервер разработки и проверьте новый пост:

```bash
npm install        # если ещё не установлено
npm run dev
```

- **Шаг 5 — Публикация:** закоммитьте и запушьте изменения в репозиторий:

```bash
git add content/blog/your-post.mdx
git commit -m "feat(blog): add post 'Заголовок'"
git push
```

- **Советы:**
  - Используйте формат даты `YYYY-MM-DD` в `date` для предсказуемого сортирования.
  - Если хотите черновики, добавляйте поле `draft: true` и отфильтровывайте их в сборке сайта.
  - Для автоматической синхронизации из Obsidian установите плагин `Obsidian Git` или настройте экспорт в папку проекта.
```
# Personal Portfolio Website

A dark-themed, minimal portfolio website built with Next.js 14 (App Router), TailwindCSS, and Framer Motion.

## Features

- Dark, premium design with rain/droplet animations
- Responsive layout with smooth animations
- Portfolio showcase
- MDX-based blog
- PC Setup page
- Contact/Social links

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser.

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- TailwindCSS
- Framer Motion
- MDX
