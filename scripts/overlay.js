export function setupAddOverlay(button, frame, onItemAdded) {
  button.addEventListener('click', () => {
    frame.hidden = false;
    frame.contentWindow.postMessage({ type: 'novo:add-overlay:open' }, '*');
  });

  window.addEventListener('message', async (event) => {
    if (event.source !== frame.contentWindow) return;
    if (event.data?.type === 'novo:add-overlay:close') frame.hidden = true;
    if (event.data?.type !== 'novo:item-added') return;

    try {
      await onItemAdded(event.data.item);
      frame.hidden = true;
    } catch (error) {
      console.error('Could not save clothing item.', error);
      frame.contentWindow.postMessage({ type: 'novo:add-overlay:error' }, '*');
    }
  });
}
