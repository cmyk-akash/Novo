import { categories } from './categories.js';
import { deleteItem, getItems, saveItem } from './database.js';
import { setupNavigation } from './navigation.js';
import { setupAddOverlay } from './overlay.js';
import { renderItems } from './render.js';

const itemCategories = document.querySelector('#item-categories');
let visibleCategories = categories;

async function refreshItems() {
  try {
    const items = await getItems();
    renderItems(itemCategories, items, visibleCategories);
  } catch (error) {
    console.error('Could not load clothing items from IndexedDB.', error);
    itemCategories.textContent = 'Your saved items could not be loaded. Please check browser storage settings.';
  }
}

setupNavigation((nextCategories) => {
  visibleCategories = nextCategories;
  refreshItems();
});

setupAddOverlay(
  document.querySelector('#add-btn'),
  document.querySelector('#add-overlay'),
  async (item) => {
    await saveItem(item);
    await refreshItems();
  },
);

itemCategories.addEventListener('click', async (event) => {
  const button = event.target.closest('.card-delete');
  if (!button) return;

  const card = button.closest('.clothes-card');
  const id = Number(card.dataset.itemId);
  if (!Number.isSafeInteger(id)) return;

  button.disabled = true;
  try {
    await deleteItem(id);
    await refreshItems();
  } catch (error) {
    console.error('Could not delete clothing item from IndexedDB.', error);
    button.disabled = false;
    button.textContent = 'TRY AGAIN';
  }
});

refreshItems();
