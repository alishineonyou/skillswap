SkillSwap — Платформа обмена навыками

🚀 Начало работы
1. Клонирование репозитория
# Клонируйте репозиторий
git clone git@github.com:PM-YandexPracticum/SkillSwap_45_3.git
cd skillswap

2. Установка зависимостей
# Установите зависимости
npm install

3. Запуск проекта
# Запустите сервер для разработки
npm run dev
После запуска откройте браузер и перейдите по адресу:
Локальная версия: http://localhost:5173

4. Проверка работоспособности
# Проверка TypeScript типов
npm run type-check
# Проверка линтером
npm run lint

# Форматирование кода
npm run format
📁 Структура проекта
text
src/
├── api/              # API-клиент и моки
├── app/              # Инициализация приложения, провайдеры
├── pages/            # Страницы приложения
├── widgets/          # Крупные составные блоки (Header, Footer, MainContent)
├── features/         # Бизнес-фичи (авторизация, избранное, заявки)
├── entities/         # Сущности предметной области (User, Skill, Request)
├── shared/           # Переиспользуемый код
│   ├── ui/           # UI-компоненты (Button, Input, Modal)
│   ├── lib/          # Вспомогательные функции
│   ├── hooks/        # Кастомные хуки         
└── styles/           # Глобальные стили

🔧 Рабочий процесс (Git Flow)
Основные ветки
main — стабильная ветка, только готовый к продакшену код
develop — основная ветка для разработки

Работа над задачами
Переключитесь на develop и получите актуальный код:
git checkout develop
git pull origin develop

Создайте ветку для задачи:
git checkout -b feature/component-name
# или
git checkout -b fix/bug-description

Формат названия ветки:
feature/ — новая фича или компонент
fix/ — исправление бага
refactor/ — рефакторинг без изменения функционала
docs/ — изменения в документации
chore/ — служебные обновления

Примеры:
feature/add-header
fix/search-input-bug
refactor/auth-logic
docs/update-readme

Работайте над задачей, делайте коммиты:
# Добавьте изменения
git add .
# Сделайте коммит с понятным сообщением
git commit -m "feature: добавил компонент Header"

Формат коммитов (Conventional Commits):
feature: — новая функциональность
fix: — исправление бага
docs: — изменения в документации
style: — форматирование, пропущенные точки с запятыми
refactor: — рефакторинг кода
test: — добавление или исправление тестов
chore: — обновление зависимостей, настройки

Запушьте ветку и создайте Pull Request:
# Первый пуш в ветку
git push -u origin feature/component-name

Создайте Pull Request на GitHub:
Перейдите в репозиторий на GitHub
Создайте PR из вашей ветки → в ветку develop
Добавьте описание изменений

Важные правила
Не коммитьте напрямую в develop или main
Каждая задача = отдельная ветка
Перед созданием PR проверьте свой код:
npm run lint
npm run type-check
npm run build

🛠 Технологии
React 18 — UI библиотека
TypeScript — типизация
Vite — сборка и дев-сервер
React Router 6 — маршрутизация
CSS Modules — стилизация
ESLint + Prettier — линтинг и форматирование

📦 Скрипты package.json
# Запуск в режиме разработки
npm run dev
# Сборка проекта
npm run build
# Предпросмотр собранного проекта
npm run preview
# Проверка TypeScript
npm run type-check
# Проверка линтером
npm run lint
# Форматирование кода
npm run format
# Комплексная проверка (линт + типы)
npm run check

🎨 Стилизация
Подход
Используем CSS Modules для изоляции стилей
Глобальные стили в src/app/styles/
Компонентные стили рядом с компонентом
CSS Custom Properties для тем и цветов

Пример структуры стилей:
src/shared/ui/Button/
├── Button.tsx
├── Button.module.css
└── index.ts

🔍 Абсолютные импорты
В проекте настроены алиасы для удобных импортов:

// Вместо:
import { Button } from '../../../shared/ui/Button';

// Используйте:
import { Button } from '@/shared/ui/Button';
import { Header } from '@/widgets/Header';
import { MainPage } from '@/pages/MainPage';
Доступные алиасы:

@/* → src/*

@shared/* → src/shared/*

@widgets/* → src/widgets/*

@pages/* → src/pages/*

@features/* → src/features/*

@entities/* → src/entities/*

@app/* → src/app/*

📝 Создание новых компонентов
UI-компоненты (в shared/ui/)
# Создайте папку компонента
mkdir -p src/shared/ui/MyComponent

# Создайте основные файлы
touch src/shared/ui/MyComponent/MyComponent.tsx
touch src/shared/ui/MyComponent/MyComponent.module.css
touch src/shared/ui/MyComponent/index.ts

# Не забудьте экспортировать компонент
# в src/shared/ui/index.ts
Страницы (в pages/)
mkdir -p src/pages/MyPage
touch src/pages/MyPage/MyPage.tsx
touch src/pages/MyPage/index.ts

🧪 Тестирование
# Запуск тестов (когда будут добавлены)
npm test
# Запуск тестов в режиме watch
npm run test:watch
# Покрытие кода тестами
npm run test:coverage

🔌 API и моки
На этапе разработки используем моки данных:
// Данные находятся в:
public/db/users.json
public/db/skills.json

// API функции в:
src/api/

🐛 Отладка
Chrome DevTools
React DevTools — для отладки компонентов
Redux DevTools — для стейт-менеджмента (если будет добавлен)

VS Code
Рекомендуемые расширения:
ESLint
Prettier
Error Lens
Auto Rename Tag
GitLens

📊 Code Review Checklist
Перед отправкой PR проверьте:
Код проходит npm run check (линт + типы)
Нет ошибок в консоли браузера
Компоненты корректно отображаются
Добавлены/обновлены типы TypeScript
Нет закомментированного кода
Сообщения коммитов соответствуют Conventional Commits
Добавлены/обновлены комментарии при необходимости


🆘 Полезные команды
# Показать текущую ветку
git branch --show-current
# Список всех веток
git branch -a
# Показать историю коммитов
git log --oneline -10
# Почистить node_modules и переустановить
rm -rf node_modules package-lock.json
npm install

🔗 Полезные ссылки
Figma макет https://www.figma.com/design/wZhyDwsS6DyYR4Oar0zBc7/SkillSwap---%D0%94%D0%BB%D1%8F-%D1%80%D0%B0%D0%B7%D1%80%D0%B0%D0%B1%D0%BE%D1%82%D1%87%D0%B8%D0%BA%D0%BE%D0%B2--Copy-?node-id=713-24139&t=7f79TWMBXYaF21MT-0
Техническое задание https://disk.yandex.ru/i/D7eaUTIc01-ZiA
Доска задач https://github.com/orgs/PM-YandexPracticum/projects/64

Важно: Если у вас возникли проблемы с настройкой окружения или работой с проектом, обратитесь к тимлиду или создайте issue в репозитории.

Удачи в разработке! 🚀