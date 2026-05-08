## Требования

- Node.js 16+
- npm 8+

## Зависимости

```bash
npm install
```

## Запуск

### Режим разработки
```bash
npm start
```

### Production-сборка
```bash
npm run build
```
Запускаем через Live Server
В папке `dist` будет html документ

## Структура проекта

```
dist/                         # Собранные файлы (после build)
node_modules/                 # Зависимости
public/
└── index.html                # HTML-шаблон
src/
├── components/
│   ├── Carousel.tsx          # Слайдер событий (Swiper)
│   ├── Epoch.tsx             # Анимированные годы
│   ├── Orbit.tsx             # Круговая навигация
│   ├── Pager.tsx             # Переключатель периодов
│   ├── Timeline.scss         # Стили компонента
│   └── Timeline.tsx          # Главный компонент таймлайна
├── data/
│   └── periods.ts            # Данные исторических периодов
├── types/
│   └── index.ts              # TypeScript интерфейсы
├── App.tsx                   # Корневой компонент
├── index.scss                # Глобальные стили
└── index.tsx                 # Точка входа
package.json
package-lock.json
tsconfig.json
webpack.config.js
README.md
```
