import type { Finding } from "./audit";


export function imageFindings(doc: Document): Finding[] {
      return [...doc.querySelectorAll("img:not([alt])")].map((img) => ({
            rule: "alt",
            message: `<img src="${img.getAttribute("src")}"> has no alt`
      }))
}