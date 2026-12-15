import './styles/main.scss';
import { categories } from './modules/categories.js';
import { getBooks } from './modules/books-api.js';
import { getCart, toggleCartItem } from './modules/cart.js';
import { initSlider } from './modules/slider.js';

const booksElement = document.querySelector('#books');
const categoriesElement = document.querySelector('#categories');
const loadMoreButton = document.querySelector('#load-more');
const titleElement = document.querySelector('#category-title');
const statusElement = document.querySelector('#catalog-status');
const cartCountElement = document.querySelector('#cart-count');

let activeCategory = categories[0];
let startIndex = 0;
let loading = false;
let hasMore = true;
const bookCache = {};

const escapeHtml = (value = '') => String(value).replace(/[&<>"']/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;',
}[char]));

const formatPrice = (saleInfo) => {
  const price = saleInfo?.listPrice;
  if (!price?.amount) return '';
  return new Intl.NumberFormat(price.currencyCode === 'RUB' ? 'ru-RU' : 'en-US', {
    style: 'currency', currency: price.currencyCode || 'USD',
  }).format(price.amount);
};

const renderCartCount = () => {
  const count = getCart().length;
  cartCountElement.textContent = count;
  cartCountElement.hidden = count === 0;
};

const renderBook = (book) => {
  bookCache[book.id] = book;
  const info = book.volumeInfo || {};
  const authors = (info.authors || []).join(', ');
  const image = info.imageLinks?.thumbnail?.replace('http:', 'https:') || 'https://placehold.co/160x220/f2eee8/6b6259?text=No+cover';
  const rating = Number(info.averageRating || 0);
  const ratingMarkup = rating > 0
    ? `<div class="book-card__rating" aria-label="Рейтинг ${rating} из 5">${'★'.repeat(Math.round(rating))}${'☆'.repeat(5 - Math.round(rating))}<span>(${Number(info.ratingsCount || 0)})</span></div>`
    : '';
  const price = formatPrice(book.saleInfo);
  const inCart = getCart().some((item) => item.id === book.id);

  return `<article class="book-card" data-book-id="${escapeHtml(book.id)}">
    <div class="book-card__cover-wrap"><img class="book-card__cover" src="${escapeHtml(image)}" alt="Обложка книги «${escapeHtml(info.title || 'Без названия')}»" loading="lazy"></div>
    <div class="book-card__body">
      <p class="book-card__author">${escapeHtml(authors || 'Автор не указан')}</p>
      <h2 class="book-card__title">${escapeHtml(info.title || 'Без названия')}</h2>
      ${ratingMarkup}
      <p class="book-card__description">${escapeHtml(info.description || 'Описание отсутствует.')}</p>
      ${price ? `<p class="book-card__price">${escapeHtml(price)}</p>` : ''}
      <button class="book-card__buy ${inCart ? 'book-card__buy--added' : ''}" type="button" data-buy-id="${escapeHtml(book.id)}">${inCart ? 'In the cart' : 'Buy now'}</button>
    </div>
  </article>`;
};

const renderCategories = () => {
  categoriesElement.innerHTML = categories.map((category) => `
    <button class="categories__item ${category.id === activeCategory.id ? 'categories__item--active' : ''}"
      type="button" data-category-id="${category.id}">${escapeHtml(category.name)}</button>`).join('');
};

const loadBooks = async (reset = false) => {
  if (loading) return;
  if (reset) {
    startIndex = 0;
    hasMore = true;
    booksElement.innerHTML = '';
  }
  if (!hasMore) return;

  loading = true;
  loadMoreButton.disabled = true;
  loadMoreButton.textContent = 'Loading...';
  statusElement.textContent = 'Загружаем книги...';

  try {
    const result = await getBooks(activeCategory.query, startIndex);
    const items = result.items || [];
    booksElement.insertAdjacentHTML('beforeend', items.map(renderBook).join(''));
    startIndex += items.length;
    hasMore = items.length === 6 && startIndex < (result.totalItems || 0);
    statusElement.textContent = items.length ? '' : 'В этой категории пока нет книг.';
    loadMoreButton.hidden = !hasMore;
  } catch (error) {
    statusElement.textContent = error.message || 'Не удалось загрузить книги.';
    loadMoreButton.hidden = startIndex === 0;
  } finally {
    loading = false;
    loadMoreButton.disabled = false;
    loadMoreButton.textContent = 'Load more';
  }
};

categoriesElement.addEventListener('click', (event) => {
  const button = event.target.closest('[data-category-id]');
  if (!button) return;
  activeCategory = categories.find((category) => category.id === button.dataset.categoryId);
  titleElement.textContent = activeCategory.name;
  renderCategories();
  loadBooks(true);
});

loadMoreButton.addEventListener('click', () => loadBooks());
booksElement.addEventListener('click', (event) => {
  const button = event.target.closest('[data-buy-id]');
  if (!button) return;
  const book = bookCache[button.dataset.buyId];
  if (!book) return;
  const added = toggleCartItem(book);
  button.classList.toggle('book-card__buy--added', added);
  button.textContent = added ? 'In the cart' : 'Buy now';
  renderCartCount();
});

renderCategories();
renderCartCount();
initSlider();
loadBooks(true);
