const dialog = document.querySelector('#image-dialog');
const zoomImage = document.querySelector('#zoom-image');
const zoomCaption = document.querySelector('#zoom-caption');
const closeImage = document.querySelector('#close-image');
const openOriginal = document.querySelector('#open-original');
let zoomTrigger;

if (typeof dialog?.showModal === 'function') {
  for (const link of document.querySelectorAll('[data-zoom]')) {
    link.addEventListener('click', (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const image = link.querySelector('img');
      event.preventDefault();
      zoomTrigger = link;
      zoomCaption.textContent = link.closest('figure').querySelector('figcaption')?.textContent || image.alt;
      zoomImage.alt = image.alt;
      zoomImage.src = link.href;
      openOriginal.href = link.href;
      dialog.showModal();
      closeImage.focus();
    });
  }
  closeImage.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => zoomTrigger?.focus());
}
