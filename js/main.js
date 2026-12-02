/* ======================================================================
   js/main.js — El Papel
   Часть 1 — основы JavaScript (занятие №15):
   переменные, объект товара, операторы, функции, вывод в консоль
   и на страницу безопасным способом (textContent).
   Часть 2 — интерактив сайта (меню, корзина, модальные окна,
   лайтбокс, поиск и фильтры каталога, валидация форм).
   ====================================================================== */

'use strict';

/* ======================================================================
   ЧАСТЬ 1. ОСНОВЫ JAVASCRIPT (занятие №15)
   ====================================================================== */

/* --- 1. Переменные разных типов данных (этап 3-5) --- */
const shopName = "El Papel";            // string
const productCount = 8;                 // number
const hasDelivery = true;               // boolean
let cartTotal = 0;                      // let — переменная, которую меняем

console.log(`Магазин: ${shopName}, товаров в каталоге: ${productCount}, доставка есть: ${hasDelivery}`);

/* --- 2. Операторы (этап 7) --- */

// Арифметические: +, -, *, /, %
const deliveryFee = 300;
const freeFrom = 2000;
console.log("Арифметические операторы:");
console.log("  2000 - 1800 =", freeFrom - 1800);
console.log("  цена 272 руб. x 5 шт =", 272 * 5);
console.log("  15 % 4 =", 15 % 4);

// Сравнения: >, <, >=, ===, !==
console.log("Операторы сравнения:");
console.log("  480 > 2000 →", 480 > freeFrom);
console.log("  2000 >= 2000 →", freeFrom >= freeFrom);
console.log("  '180' === 180 →", "180" === 180); // строгое равенство

// Логические: &&, ||, !
const orderAmount = 2300;
const isBigOrder = orderAmount >= freeFrom && hasDelivery;
console.log("Логические операторы:");
console.log(`  заказ ${orderAmount} руб. — бесплатная доставка →`, isBigOrder);
console.log("  !hasDelivery →", !hasDelivery);

/* --- 3. Пять функций работы с товаром (этап 8-12) --- */

/**
 * 1) Форматирует цену: число → строка «320 руб.»
 */
function formatPrice(price) {
  return `${price} руб.`;
}

/**
 * 2) Считает сумму скидки в рублях.
 */
function calculateDiscount(price, discountPercent) {
  return price * discountPercent / 100;
}

/**
 * 3) Считает цену со скидкой (округляем до рубля).
 */
function calculateFinalPrice(price, discountPercent) {
  return Math.round(price - calculateDiscount(price, discountPercent));
}

/**
 * 4) Возвращает статус товара по свойству isAvailable.
 */
function getProductStatus(productItem) {
  if (productItem.isAvailable) {
    return "В наличии";
  }
  return "Нет в наличии";
}

/**
 * 5) Собирает итоговое описание товара одной строкой.
 */
function createProductSummary(productItem) {
  const finalPrice = calculateFinalPrice(productItem.price, productItem.discountPercent);
  return `${productItem.title}: ${formatPrice(finalPrice)} (без скидки ${formatPrice(productItem.price)}). Статус: ${getProductStatus(productItem)}.`;
}

/* --- 4. Работа с объектом товара из js/data.js --- */
console.log("Работа с объектом товара:");
console.log("  Название:", product.title);
console.log("  Категория:", product.category);
console.log(`  Цена: ${formatPrice(product.price)}`);
console.log(`  Скидка ${product.discountPercent}% = ${calculateDiscount(product.price, product.discountPercent)} руб.`);
console.log(`  Итоговая цена: ${formatPrice(calculateFinalPrice(product.price, product.discountPercent))}`);
console.log("  Статус:", getProductStatus(product));
console.log("  Итог:", createProductSummary(product));

// Дополнительный товар вне наличия — проверка обеих веток getProductStatus
const sampleFolder = { title: "Папка-регистратор «Фолиант»", price: 210, discountPercent: 0, isAvailable: false };
console.log("  Статус папки:", getProductStatus(sampleFolder));

/* --- 5. Вывод на страницу БЕЗОПАСНЫМ способом (этап 13) --- */

// Учебное сообщение о том, что скрипт выполнился
const jsMessage = document.querySelector(".js-message");
if (jsMessage) {
  jsMessage.textContent = `JavaScript подключён корректно. Магазин ${shopName}: скрипт main.js выполнился.`;
}

// Итоговое описание товара — только через textContent
const productOutput = document.querySelector(".product-output");
if (productOutput) {
  const lines = [
    `Объект товара (js/data.js):`,
    `  title:          "${product.title}"`,
    `  category:       "${product.category}"`,
    `  price:          ${product.price} руб.`,
    `  discountPercent: ${product.discountPercent}%`,
    `  rating:         ${product.rating}`,
    `  isAvailable:    ${product.isAvailable}`,
    ``,
    `Результаты функций:`,
    `  formatPrice(${product.price})            → ${formatPrice(product.price)}`,
    `  calculateDiscount(${product.price}, ${product.discountPercent})  → ${calculateDiscount(product.price, product.discountPercent)} руб.`,
    `  calculateFinalPrice(${product.price}, ${product.discountPercent}) → ${formatPrice(calculateFinalPrice(product.price, product.discountPercent))}`,
    `  getProductStatus(product)        → ${getProductStatus(product)}`,
    ``,
    `createProductSummary(product):`,
    `  ${createProductSummary(product)}`,
    ``,
    `Проверка операторов:`,
    `  ${orderAmount} >= ${freeFrom} && hasDelivery → ${isBigOrder}`,
    `  "180" === 180 → ${"180" === 180} (строгое сравнение)`
  ];
  productOutput.textContent = lines.join("\n");
}

// Так делать НЕЛЬЗЯ: innerHTML со строкой от пользователя открывает XSS.
// const bad = document.querySelector('.js-message');
// bad.innerHTML = '<img src=x onerror="alert(1)">'; // ← уязвимость, пример закрыт
// Правильный путь выше: textContent вставляет данные как текст.

/* ======================================================================
   ЧАСТЬ 2. ИНТЕРАКТИВ САЙТА
   ====================================================================== */

/* --- 6. Мобильное меню (бургер) --- */
const navToggle = document.querySelector(".topnav__toggle");
const navMenu = document.getElementById("primary-menu");

if (navToggle && navMenu) {
  navToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Закрыть меню" : "Открыть меню");
  });

  // Закрываем меню после перехода по ссылке
  navMenu.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      navMenu.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });
}

/* --- 7. Кнопка «наверх» --- */
const backToTop = document.querySelector("[data-back-to-top]");
if (backToTop) {
  window.addEventListener("scroll", () => {
    backToTop.classList.toggle("is-visible", window.scrollY > 600);
  }, { passive: true });
  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* --- 8. Тост-уведомления --- */
const toast = document.createElement("div");
toast.className = "toast";
toast.setAttribute("role", "status");
toast.setAttribute("aria-live", "polite");
document.body.appendChild(toast);
let toastTimer = null;

function showToast(message) {
  toast.textContent = message; // только textContent — безопасно
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2600);
}

/* --- 9. Корзина: список товаров, панель, localStorage --- */
const cartCounters = document.querySelectorAll("[data-cart-count]");
const cartLink = document.querySelector(".cart-link");
const cartPanel = document.getElementById("cart-panel");
const cartItemsEl = document.getElementById("cart-items");
const cartEmptyEl = document.getElementById("cart-empty");
const cartFootEl = document.getElementById("cart-foot");
const cartTotalEl = document.getElementById("cart-total");
const CART_KEY = "elpapel-cart";

let cart = [];
try {
  cart = JSON.parse(localStorage.getItem(CART_KEY)) || [];
} catch {
  cart = [];
}

function saveCart() {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  } catch {
    /* приватный режим — просто игнорируем */
  }
}

function cartCountTotal() {
  return cart.reduce((sum, item) => sum + item.qty, 0);
}

function cartSumTotal() {
  return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}

function updateCartUI() {
  const count = cartCountTotal();
  cartCounters.forEach((el) => { el.textContent = String(count); });
  if (cartLink) {
    cartLink.setAttribute("aria-label", `Корзина, товаров: ${count}`);
  }
}

function addToCart(name, price) {
  const existing = cart.find((item) => item.name === name);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ name, price: Number(price), qty: 1 });
  }
  saveCart();
  updateCartUI();
  renderCart();
}

function removeFromCart(name) {
  cart = cart.filter((item) => item.name !== name);
  saveCart();
  updateCartUI();
  renderCart();
}

function clearCart() {
  cart = [];
  saveCart();
  updateCartUI();
  renderCart();
}

// Рендер списка товаров в панели корзины (безопасно: только textContent)
function renderCart() {
  if (!cartItemsEl) return;

  cartItemsEl.textContent = "";

  cart.forEach((item) => {
    const li = document.createElement("li");
    li.className = "cart-item";

    const info = document.createElement("div");
    info.className = "cart-item__info";
    const nameEl = document.createElement("span");
    nameEl.className = "cart-item__name";
    nameEl.textContent = item.name;
    const metaEl = document.createElement("span");
    metaEl.className = "cart-item__meta";
    metaEl.textContent = `${formatPrice(item.price)} × ${item.qty} шт.`;
    info.append(nameEl, metaEl);

    const right = document.createElement("div");
    right.className = "cart-item__right";
    const lineEl = document.createElement("span");
    lineEl.className = "cart-item__line";
    lineEl.textContent = formatPrice(item.price * item.qty);
    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "cart-item__remove";
    removeBtn.setAttribute("aria-label", `Удалить из корзины: ${item.name}`);
    removeBtn.textContent = "×";
    removeBtn.addEventListener("click", () => removeFromCart(item.name));
    right.append(lineEl, removeBtn);

    li.append(info, right);
    cartItemsEl.appendChild(li);
  });

  if (cartEmptyEl) cartEmptyEl.hidden = cart.length > 0;
  if (cartFootEl) cartFootEl.hidden = cart.length === 0;
  if (cartTotalEl) cartTotalEl.textContent = formatPrice(cartSumTotal());
}

function openCart() {
  if (cartPanel && typeof cartPanel.showModal === "function") {
    cartPanel.showModal();
  }
}

function closeCart() {
  if (cartPanel && cartPanel.open) {
    cartPanel.close();
  }
}

// Кнопки «В корзину» в каталоге и на странице товара
document.querySelectorAll("[data-add-product]").forEach((button) => {
  button.addEventListener("click", () => {
    if (button.disabled) return;
    addToCart(button.dataset.addProduct, Number(button.dataset.price || 0));
    showToast(`Добавлено: ${button.dataset.addProduct}. Всего ${cartCountTotal()} шт.`);
    console.log(`Корзина: ${cartCountTotal()} шт. на сумму ${formatPrice(cartSumTotal())}`);
  });
});

// Открытие/закрытие панели корзины
document.querySelectorAll("[data-open-cart]").forEach((btn) => {
  btn.addEventListener("click", () => {
    openCart();
    btn.setAttribute("aria-expanded", "true");
  });
});
document.querySelectorAll("[data-close-cart]").forEach((btn) => {
  btn.addEventListener("click", closeCart);
});
if (cartPanel) {
  // клик по фону (backdrop) закрывает панель
  cartPanel.addEventListener("click", (event) => {
    if (event.target === cartPanel) closeCart();
  });
  cartPanel.addEventListener("close", () => {
    if (cartLink) cartLink.setAttribute("aria-expanded", "false");
  });
}
document.querySelectorAll("[data-clear-cart]").forEach((btn) => {
  btn.addEventListener("click", () => {
    clearCart();
    showToast("Корзина очищена");
  });
});

// При загрузке страницы показываем актуальное состояние корзины
updateCartUI();
renderCart();

/* --- 10. Модальное окно быстрого заказа --- */
const orderDialog = document.getElementById("order-dialog");

if (orderDialog) {
  document.querySelectorAll("[data-open-order]").forEach((button) => {
    button.addEventListener("click", () => {
      const hiddenField = orderDialog.querySelector("#selected-product");
      if (hiddenField) hiddenField.value = button.dataset.openOrder;
      orderDialog.showModal();
    });
  });

  const dialogCloseBtns = orderDialog.querySelectorAll("#close-order-dialog, #close-order-dialog-2");
  dialogCloseBtns.forEach((btn) => btn.addEventListener("click", () => orderDialog.close()));
}

/* --- 11. Лайтбокс фотографий (аналог dialog photo-lightbox) --- */
const lightbox = document.getElementById("photo-lightbox");

if (lightbox) {
  const lightboxImg = lightbox.querySelector("#lightbox-img");
  const lightboxCaption = lightbox.querySelector("#lightbox-caption");
  const photoButtons = [...document.querySelectorAll("[data-lightbox]")];
  const photos = photoButtons.map((btn) => {
    const img = btn.querySelector("img");
    return { src: img.getAttribute("srcset") ? img.getAttribute("src") : img.getAttribute("src"), alt: img.alt };
  });
  let currentPhoto = 0;

  function openLightbox(index) {
    currentPhoto = (index + photos.length) % photos.length;
    const photo = photos[currentPhoto];
    lightboxImg.src = photo.src;
    lightboxImg.alt = photo.alt;
    lightboxCaption.textContent = `${photo.alt} — фото ${currentPhoto + 1} из ${photos.length}`;
    lightbox.showModal();
  }

  photoButtons.forEach((btn) => {
    btn.addEventListener("click", () => openLightbox(Number(btn.dataset.lightbox)));
  });

  lightbox.querySelector("#close-lightbox").addEventListener("click", () => lightbox.close());
  lightbox.querySelector("#lightbox-prev").addEventListener("click", () => openLightbox(currentPhoto - 1));
  lightbox.querySelector("#lightbox-next").addEventListener("click", () => openLightbox(currentPhoto + 1));

  // Стрелки клавиатуры внутри открытого лайтбокса
  lightbox.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") openLightbox(currentPhoto - 1);
    if (event.key === "ArrowRight") openLightbox(currentPhoto + 1);
  });
}

/* --- 12. Копирование адреса --- */
document.querySelectorAll("[data-copy-address]").forEach((button) => {
  button.addEventListener("click", async () => {
    const address = button.dataset.copyAddress;
    try {
      await navigator.clipboard.writeText(address);
      showToast("Адрес скопирован: " + address);
    } catch {
      showToast("Не удалось скопировать — скопируйте вручную: " + address);
    }
  });
});

/* --- 13. Подсветка «сегодня» в таблице часов --- */
const todayRow = document.querySelector(`.week-table [data-day="${new Date().getDay()}"]`);
if (todayRow) {
  todayRow.classList.add("is-today");
  todayRow.setAttribute("aria-current", "date");
}

/* --- 14. Каталог: живой поиск + фильтры --- */
const searchInput = document.getElementById("catalog-search");
const searchForm = document.getElementById("catalog-search-form");
const filtersForm = document.getElementById("catalog-filters");
const noneFound = document.getElementById("none-found");
const showAllBtn = document.getElementById("show-all-items");

const catalogState = { query: "", priceFrom: null, priceTo: null, cats: null };

function dishMatches(dish) {
  const { query, priceFrom, priceTo, cats } = catalogState;
  const price = Number(dish.dataset.price);
  const cat = dish.dataset.category;

  if (query && !dish.textContent.toLowerCase().includes(query)) return false;
  if (priceFrom !== null && price < priceFrom) return false;
  if (priceTo !== null && price > priceTo) return false;
  if (cats && !cats.has(cat)) return false;
  return true;
}

function applyCatalogFilters() {
  const dishes = document.querySelectorAll(".dish");
  const sections = document.querySelectorAll(".cat-section");
  let visibleTotal = 0;

  dishes.forEach((dish) => {
    const show = dishMatches(dish);
    dish.hidden = !show;
    if (show) visibleTotal += 1;
  });

  sections.forEach((section) => {
    const visibleInSection = section.querySelectorAll(".dish:not([hidden])").length;
    section.hidden = visibleInSection === 0;
    const countLabel = section.querySelector(".cat-section__count");
    if (countLabel) countLabel.textContent = `${visibleInSection} ${visibleInSection === 1 ? "товар" : visibleInSection < 5 ? "товара" : "товаров"}`;
  });

  if (noneFound) noneFound.hidden = visibleTotal !== 0;
}

if (searchInput) {
  searchInput.addEventListener("input", () => {
    catalogState.query = searchInput.value.trim().toLowerCase();
    applyCatalogFilters();
  });
}

if (searchForm) {
  searchForm.addEventListener("submit", (event) => {
    event.preventDefault(); // страница статическая — показываем результат фильтрацией
    catalogState.query = searchInput.value.trim().toLowerCase();
    applyCatalogFilters();
  });
}

if (filtersForm) {
  filtersForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const from = filtersForm.querySelector("#filter-price-from").value;
    const to = filtersForm.querySelector("#filter-price-to").value;
    catalogState.priceFrom = from === "" ? null : Number(from);
    catalogState.priceTo = to === "" ? null : Number(to);
    const checked = filtersForm.querySelectorAll('input[name="cat"]:checked');
    catalogState.cats = new Set([...checked].map((c) => c.value));
    applyCatalogFilters();
    showToast("Фильтры применены");
  });

  filtersForm.addEventListener("reset", () => {
    catalogState.priceFrom = null;
    catalogState.priceTo = null;
    catalogState.cats = null;
    applyCatalogFilters();
  });
}

if (showAllBtn) {
  showAllBtn.addEventListener("click", () => {
    catalogState.query = "";
    catalogState.priceFrom = null;
    catalogState.priceTo = null;
    catalogState.cats = null;
    if (searchInput) searchInput.value = "";
    if (filtersForm) filtersForm.reset();
    applyCatalogFilters();
    if (searchInput) searchInput.focus();
  });
}

/* --- 15. Валидация форм (заявка, обратная связь, быстрый заказ) --- */
const phoneRegex = /^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$/;

function validateField(field) {
  const value = field.type === "checkbox" ? "" : field.value.trim();

  if (field.required && field.type === "checkbox" && !field.checked) return false;
  if (field.required && field.type !== "checkbox" && value === "") return false;
  if (field.type === "email" && value !== "" && !/^\S+@\S+\.\S+$/.test(value)) return false;
  if (field.type === "tel" && value !== "" && !phoneRegex.test(value)) return false;
  if (field.minLength > 0 && value !== "" && value.length < field.minLength) return false;
  return true;
}

function bindValidation(formId, successId) {
  const form = document.getElementById(formId);
  if (!form) return;

  const success = document.getElementById(successId);

  form.addEventListener("submit", (event) => {
    event.preventDefault(); // без бэкенда: показываем результат сами

    const fields = [...form.querySelectorAll("input, select, textarea")];
    let firstInvalid = null;

    fields.forEach((field) => {
      const wrapper = field.closest(".form-field");
      const valid = validateField(field);
      field.setAttribute("aria-invalid", String(!valid));
      if (wrapper) wrapper.classList.toggle("has-error", !valid);
      if (!valid && !firstInvalid) firstInvalid = field;
    });

    if (firstInvalid) {
      firstInvalid.focus();
      showToast("Проверьте выделенные поля формы");
      return;
    }

    if (success) success.hidden = false;
    showToast(formId === "order-form-page" ? "Заявка отправлена!" : "Сообщение отправлено!");
    form.reset();
    fields.forEach((field) => {
      field.setAttribute("aria-invalid", "false");
      const wrapper = field.closest(".form-field");
      if (wrapper) wrapper.classList.remove("has-error");
    });
    if (success) success.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });

  // Живая очистка ошибки при исправлении поля
  form.querySelectorAll("input, select, textarea").forEach((field) => {
    field.addEventListener("input", () => {
      if (validateField(field)) {
        field.setAttribute("aria-invalid", "false");
        const wrapper = field.closest(".form-field");
        if (wrapper) wrapper.classList.remove("has-error");
      }
    });
  });
}

bindValidation("order-form-page", "success-message-page");
bindValidation("feedback-form", "success-message-feedback");
bindValidation("order-form", "success-message");

console.log(`${shopName}: main.js завершил инициализацию интерактива.`);
