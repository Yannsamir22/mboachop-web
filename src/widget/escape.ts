export function connectEscape(caatalogue: HTMLElement): void {
  caatalogue.addEventListener("keydown", (event) => {
    const box = event.target;
    if (event.key !== "Escape" || !(box instanceof HTMLInputElement)) return;
    box.value = "1";
    box.select();
  });
}
