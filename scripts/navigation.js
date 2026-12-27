import { categories } from './categories.js';

export function setupNavigation(onFilterChange) {
  const triggers = [...document.querySelectorAll('.nav-trigger')];
  let activeFilter = null;

  function renderFilter() {
    const visibleCategories = activeFilter
      ? categories.filter((category) => activeFilter.name
        ? category.name === activeFilter.name
        : category.group === activeFilter.group)
      : categories;
    onFilterChange(visibleCategories);
  }

  function closeMenus(except) {
    triggers.forEach((trigger) => {
      if (trigger !== except) {
        trigger.setAttribute('aria-expanded', 'false');
        trigger.closest('.nav-item').classList.remove('is-open');
      }
    });
  }

  triggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const opening = trigger.getAttribute('aria-expanded') !== 'true';
      closeMenus(trigger);
      trigger.setAttribute('aria-expanded', String(opening));
      trigger.closest('.nav-item').classList.toggle('is-open', opening);
      activeFilter = { group: trigger.closest('.nav-item').id.replace('nav-item-', '') };
      renderFilter();
    });
    trigger.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        closeMenus();
        trigger.focus();
      }
    });
  });

  document.addEventListener('click', (event) => {
    const categoryLink = event.target.closest('.dropdown a');
    if (categoryLink) {
      const selected = categories.find((category) => category.id === categoryLink.hash.slice(1));
      if (selected) {
        event.preventDefault();
        activeFilter = { name: selected.name };
        closeMenus();
        renderFilter();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }
    if (!event.target.closest('.nav-item')) closeMenus();
  });

  document.querySelector('#logo').addEventListener('click', () => {
    activeFilter = null;
    renderFilter();
  });

  return renderFilter;
}
