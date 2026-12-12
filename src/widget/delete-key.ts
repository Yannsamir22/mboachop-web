export function connectDeleteKey(lines: HTMLElement): void {
  lines.addEventListener("keydown", (event) => {
    if (event.key !== "Delete") return;
    const li = (event.target as Element).closest("li");
    li?.querySelector<HTMLElement>('[data-action="remove"]')?.click();
  });
}
