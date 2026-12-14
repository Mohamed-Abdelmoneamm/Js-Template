export function initGallery() {
  const collection = document.querySelector(".images-box");
  const items = Array.from(collection.querySelectorAll("img"));
  const dialog = document.querySelector("#viewer");
  const image = dialog.querySelector("img");
  const caption = dialog.querySelector("h3");
  let index = 0;
  let opener;
  let touchStart;

  function display(position) {
    index = (position + items.length) % items.length;
    const item = items[index];
    image.src = item.currentSrc || item.src;
    image.alt = item.alt;
    caption.textContent = `${index + 1} / ${items.length} · ${item.alt}`;
  }

  collection.addEventListener("click", event => {
    const button = event.target.closest("button");
    if (!button) return;
    opener = button;
    display(items.indexOf(button.querySelector("img")));
    dialog.showModal();
  });

  dialog.querySelector(".previous").addEventListener("click", () => display(index - 1));
  dialog.querySelector(".next").addEventListener("click", () => display(index + 1));
  dialog.querySelector(".close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("close", () => {
    image.removeAttribute("src");
    opener?.focus({ preventScroll: true });
  });
  dialog.addEventListener("keydown", event => {
    if (event.key === "ArrowLeft") display(index - 1);
    if (event.key === "ArrowRight") display(index + 1);
  });
  dialog.addEventListener("click", event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    const outside = event.clientX < rect.left || event.clientX > rect.right ||
      event.clientY < rect.top || event.clientY > rect.bottom;
    if (outside) dialog.close();
  });

  image.addEventListener("touchstart", event => {
    touchStart = event.touches.length === 1 ? event.touches[0] : null;
  }, { passive: true });
  image.addEventListener("touchend", event => {
    if (!touchStart) return;
    const end = event.changedTouches[0];
    const dx = end.clientX - touchStart.clientX;
    const dy = end.clientY - touchStart.clientY;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
      display(index + (dx < 0 ? 1 : -1));
    }
    touchStart = null;
  }, { passive: true });
}
