# Отчет по развертыванию проекта FishLove

## 1. Схема архитектуры проекта
Архитектура проекта построена по схеме «Фуллстек-приложение на Node.js» с обратным прокси:
`Браузер (https) -> Nginx (порт 443) -> Node.js App (порт 5000) -> Firebase (облачная БД)`

## 2. Таблица сервисов
| Название сервиса | Технология       | Внутренний порт | Продакшен-сервер     |
| `app`            | Node.js, Express | 5000            | `node src/server.js` |
| `nginx`          | Nginx            | 80, 443         | Nginx (alpine)       |

## 3. Переменные окружения и секреты
*   `SECRET_KEY` (секрет, ключ для cookie-session)
*   `FIREBASE_KEY_PATH` (путь к файлу ключа Firebase)
*   `NODE_ENV` (режим работы)
*   `PORT` (порт приложения)
*   `firebase_key.json` (файл сервисного аккаунта)
*   `*.pem`, `*.key` (SSL-сертификаты для Nginx)

## 4. Команды для запуска и остановки проекта
*   **Запуск (с пересборкой):** `docker compose up --build -d`
*   **Остановка:** `docker compose down`
*   **Просмотр логов:** `docker compose logs -f`

## 5. Скриншоты

### 5.1. Вывод команды `docker compose ps`
![docker compose ps](screenshots/docker-compose-ps.png)

### 5.2. Страница проекта с замком HTTPS
![Сайт с HTTPS](screenshots/https-site.png)

### 5.3. Вкладка Network с запросом к API и заголовками
![Network API](screenshots/network-api.png)

### 5.4. Список контейнеров в Docker Desktop
![Docker Desktop](screenshots/docker-desktop.png)

### 5.5. Успешное выполнение workflow GitHub Actions (Доп. задание)
![GitHub Actions](screenshots/github-actions.png)

## 6. Список ошибок и способы их устранения
1.  **Ошибка `Cannot find module './db'`** — неправильный путь при импорте. Исправлено заменой на `require("../db")`.
2.  **Ошибка `ReferenceError: getDb is not defined`** — отсутствовал импорт в файле `routes/auth.js`. Исправлено добавлением `const { getDb } = require("../db");`.
3.  **Пропадали фотографии при перезапуске Docker** — контейнеры эфемерны. Исправлено добавлением Volume в `docker-compose.yml` (`./public/uploads:/app/public/uploads`).
4.  **Ошибка `mkcert: Access is denied`** — попытка запуска из системной папки. Исправлено переходом в папку проекта (`cd`).
5.  **Ошибка 500 при регистрации** — не был задан `SECRET_KEY` в переменных окружения Docker. Исправлено передачей `-e SECRET_KEY=...` (или в `docker-compose.yml`).