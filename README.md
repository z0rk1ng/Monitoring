# Monitoring — Система мониторинга веб-приложений

Проект представляет собой Fullstack-приложение для управления и мониторинга программного обеспечения.
**Стек технологий:** Backend (FastAPI, SQLite, SQLAlchemy, Pydantic) + Frontend (React, Vite).

## Требования

Перед началом работы убедитесь, что на вашем компьютере установлены:
- **Python** 3.10 или выше (проверка: `python --version`)
- **Node.js** 18 или выше (проверка: `node --version`)
- **npm** 9 или выше (проверка: `npm --version`)
- **Git** (для клонирования репозитория)

## Шаг 1. Клонирование репозитория

Откройте терминал и выполните:

git clone [https://github.com/ВАШ_ЛОГИН/Monitoring.git](https://github.com/z0rk1ng/Monitoring.git)
cd Monitoring

## Шаг 2. Запуск Backend (FastAPI)
Вся работа с бэкендом происходит в папке backend.

Перейдите в папку бэкенда:

cd backend

Создайте виртуальное окружение:

python -m venv venv
Активируйте виртуальное окружение:
(PowerShell):

Set-ExecutionPolicy -ExecutionPolicy Bypass -Scope Process
venv\Scripts\activate

CMD:
venv\Scripts\activate.bat

Установите зависимости:

python -m pip install fastapi
python -m pip install pydantic sqlalchemy
python -m pip install uvicorn
python -m pip install --upgrade pip
pip install -r requirements.txt

Запустите сервер разработки:
python -m uvicorn main:app --reload

Проверка:
Сервер доступен по адресу: http://127.0.0.1:6767
Интерактивная документация (Swagger UI): http://127.0.0.1:6767/docs

## Шаг 3. Запуск Frontend (React + Vite)
(!!!) Для запуска фронтенда откройте новый (второй) терминал, не закрывая тот, где работает backend.
Перейдите в папку фронтенда:
cd frontend
Установите пакеты Node.js:
npm install

Запустите сервер разработки:
npm run dev

Проверка:
Приложение доступно по адресу: http://localhost:5242
Убедитесь, что backend запущен, чтобы фронтенд мог отправлять запросы.

## Шаг 4. Запуск тестов
Тесты Backend
Убедитесь, что вы находитесь в папке backend и виртуальное окружение (venv) активировано. Выполните:
# Установка пакетов для тестов (если не установлены)
pip install pytest httpx

# Запуск тестов
python -m pytest tests/ -v
Ожидаемый результат: 6 passed.

Тесты Frontend (Vitest)
Откройте терминал в папке frontend и выполните:
npm test
Ожидаемый результат: 2 passed.
