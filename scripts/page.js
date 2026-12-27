const partials = [
  { target: '#site-header', file: './partials/header.html' },
  { target: '#site-content', file: './partials/inventory.html' },
];

async function loadPartial({ target, file }) {
  const response = await fetch(file);
  if (!response.ok) throw new Error(`Could not load ${file}: ${response.status}`);
  document.querySelector(target).innerHTML = await response.text();
}

try {
  await Promise.all(partials.map(loadPartial));
  await import('./main.js');
} catch (error) {
  console.error('Could not load the page structure.', error);
  document.querySelector('#site-content').textContent = 'The page could not be loaded. Please refresh and try again.';
}
