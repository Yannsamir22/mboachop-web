import { message } from "./messages.ts";

export function connectQuietStatus(
  root: HTMLElement,
  status: HTMLElement,
  delay= 500,
): void {
  let timer: ReturnType<typeof setTimeout> | undefined;
  root.addEventListener("basketchange", ({ detail }) => {
    clearTimeout(timer);
    timer = setTimeout(() => (status.textContent = message(detail)), delay);
  });
}
