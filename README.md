# SF Test Mag — Bookshop

Учебный проект интернет-магазина книг на JavaScript (SPA).

## Запуск

```bash
npm install
npm start
```

Сборка production-версии:

```bash
npm run build
```

Проверка JavaScript:

```bash
npm run lint
```

## Google Books API

Приложение получает книги из Google Books API. Ключ необязателен для пробных запросов, но для стабильной работы рекомендуется создать файл `.env` в корне проекта на основе `.env.example` и указать `GOOGLE_BOOKS_API_KEY`.

## Реализовано

- Адаптивная главная страница Bookshop с закреплённой шапкой.
- Автоматический слайдер с переключением каждые пять секунд и точками навигации.
- Категории Google Books, загрузка первых шести книг и кнопка Load more.
- Карточки книг с обложкой-заглушкой, авторами, рейтингом, описанием и ценой.
- Добавление и удаление книг в корзине с сохранением в localStorage.
- Модульная структура ES6, Sass, БЭМ, Webpack Dev Server и ESLint.
- Production-сборка с отдельным CSS и минификацией JS/CSS.

## Структура

- `src/index.js` — точка входа и логика интерфейса.
- `src/modules/` — категории, API, корзина и слайдер.
- `src/styles/main.scss` — стили.
- `public/index.html` — HTML-шаблон.
