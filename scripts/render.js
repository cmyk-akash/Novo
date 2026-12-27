let imageUrls = [];

export function renderItems(container, items, categories) {
  imageUrls.forEach(URL.revokeObjectURL);
  imageUrls = [];
  container.replaceChildren();

  categories.forEach((category) => {
    const categoryItems = items.filter((item) => item.category === category.name);
    const section = document.createElement('section');
    section.className = 'category-section';
    section.id = category.id;

    const heading = document.createElement('h2');
    heading.className = 'category-heading';
    heading.textContent = category.name;
    section.append(heading);

    const cards = document.createElement('div');
    cards.className = 'clothes-cards';
    if (categoryItems.length === 0) {
      const empty = document.createElement('p');
      empty.className = 'category-empty';
      empty.textContent = 'No items in this category yet.';
      cards.append(empty);
    }

    categoryItems.forEach((item) => {
      const card = document.createElement('article');
      card.className = 'clothes-card';
      card.dataset.itemId = item.id;

      if (item.image instanceof Blob && item.image.size) {
        const image = document.createElement('img');
        const imageUrl = URL.createObjectURL(item.image);
        imageUrls.push(imageUrl);
        image.src = imageUrl;
        image.alt = item.name;
        card.append(image);
      } else {
        const placeholder = document.createElement('div');
        placeholder.className = 'card-image-placeholder';
        placeholder.textContent = 'NO IMAGE';
        card.append(placeholder);
      }

      const info = document.createElement('div');
      info.className = 'card-info';
      const name = document.createElement('h3');
      name.textContent = item.name;
      info.append(name);

      const brand = document.createElement('p');
      brand.className = 'card-category';
      brand.textContent = item.brand || category.name;
      info.append(brand);

      const details = document.createElement('p');
      details.className = 'card-description';
      details.textContent = [`Size: ${item.size || 'Not set'}`, `Color: ${item.color || 'Not set'}`, `Quantity: ${item.quantity}`].join(' · ');
      info.append(details);

      const deleteButton = document.createElement('button');
      deleteButton.type = 'button';
      deleteButton.className = 'card-delete';
      deleteButton.textContent = 'DELETE';
      deleteButton.setAttribute('aria-label', 'Delete ' + item.name);
      info.append(deleteButton);
      card.append(info);
      cards.append(card);
    });

    section.append(cards);
    container.append(section);
  });
}
