# Pull Request: JavaScript-слой и аудит доступности

**Ветка:** `feature/js-basics` → `main`

## Что сделано

- Подключены `js/data.js` и `js/main.js` на всех страницах (defer, data.js первым).
- `js/data.js` — объект товара «Текстовыделитель „Сонет“» (`title`, `category`,
  `price`, `discountPercent`, `rating`, `isAvailable`).
- `js/main.js` — функции `formatPrice`, `calculateDiscount`, `calculateFinalPrice`,
  `getProductStatus`, `createProductSummary`; демонстрация арифметических,
  логических операторов и строгого сравнения в консоли; вывод итогового
  описания товара на главную безопасным способом через `textContent`
  (блок «Проверка JavaScript»).
- Интерактив: бургер-меню с `aria-expanded`, кнопка «наверх», счётчик корзины
  и тосты, модальное окно быстрого заказа (`<dialog>`), фотолайтбокс со стрелками,
  копирование адреса, подсветка «сегодня» в таблице часов, живой поиск и фильтры
  каталога (цена + категории), валидация форм с `aria-invalid`.
- Отчёты аудита в `lighthouse/`: Lighthouse accessibility = **100** на всех пяти
  страницах, axe-core — **0 нарушений** (WCAG 2 A/AA).

## Как проверялось

- `node --check` для обоих скриптов;
- Puppeteer-смоук: клик «В корзину» → счётчик и тост, открытие `<dialog>`,
  раскрытие мобильного меню, обновление блока «Проверка JavaScript»;
- Lighthouse 5.x (`--only-categories=accessibility`) по каждой странице;
- `@axe-core/puppeteer` с тегами `wcag2a/wcag2aa/wcag21a/wcag21aa`.

## Чек-лист

- [x] Скрипты подключены на всех страницах, ошибок в консоли нет
- [x] `textContent` вместо `innerHTML` для пользовательских строк
- [x] Данные о товаре вынесены в `data.js`
- [x] Итоговая цена на странице товара совпадает с расчётом функции (320 − 15% = 272 руб.)
- [x] Lighthouse accessibility = 100, axe = 0 нарушений

## Публикация

```bash
git remote add origin <URL-вашего-репозитория>
git push -u origin main
git push origin feature/js-basics
# затем открыть PR из ветки feature/js-basics в main на GitHub/GitLab
```
