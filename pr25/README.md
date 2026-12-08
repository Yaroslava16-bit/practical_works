# Практическая работа №25: Деплой приложения

## Ссылки на задеплоенные приложения:
1. **Frontend URL:** **
2. **Backend URL:** **

---

## Инструкция по деплою (Бэкенд на Render)
1. Зарегистрируйтесь на [Render.com](https://render.com/).
2. Нажмите **New +** -> **Web Service**.
3. Подключите ваш GitHub репозиторий.
4. Настройки:
   - **Root Directory:** `pr25/backend`
   - **Environment:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
5. В разделе **Environment Variables** добавьте:
   - `PORT`: `5000` (или оставьте пустым, Render даст свой).
6. Нажмите **Create Web Service**. Скопируйте полученный URL.

## Инструкция по деплою (Фронтенд на Vercel)
1. Зарегистрируйтесь на [Vercel.com](https://vercel.com/).
2. Нажмите **Add New** -> **Project**.
3. Импортируйте ваш GitHub репозиторий.
4. Настройки:
   - **Framework Preset:** `Create React App`
   - **Root Directory:** выберите `pr25/frontend`
5. В разделе **Environment Variables** добавьте:
   - Key: `REACT_APP_API_URL`
   - Value: `[URL вашего бэкенда на Render]/api/items` (например, `https://my-api.onrender.com/api/items`).
6. Нажмите **Deploy**.

## Проблемы, с которыми столкнулись, и их решение
1. **Ошибка CORS:** Браузер блокировал запросы с фронтенда (Vercel) на бэкенд (Render). *Решение:* В файле `server.js` была настроена динамическая проверка `origin` с использованием переменной `FRONTEND_URL`.
2. **Ошибка 404 при обновлении страницы:** При переходе по ссылке или перезагрузке страницы React-приложение падало в 404. *Решение:* Добавлен файл `vercel.json` с правилом `rewrites`, который перенаправляет все запросы на `index.html`.
