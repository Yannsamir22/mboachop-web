import { formatFcfa } from "../lib/money";
import type { Product } from "../model/catalogue";
import { $, cloneTemplate } from "./dom";

function productItem(product: Product): HTMLLIElement {
  const li = cloneTemplate<HTMLLIElement>("product-template");
  li.dataset.productId = product.id;
  li.dataset.type = product.type;
  $(li, ".name").textContent = product.name;
  const price = $<HTMLDataElement>(li, ".price");
  price.value = String(product.priceFcfa);
  price.textContent = formatFcfa(product.priceFcfa);
  // hidden words that make each label and button name unique
  $(li, "label .for").textContent = ` of ${product.name}`;
  $(li, "button .for").textContent = ` ${product.name}`;
  if (!product.available) {
    $<HTMLInputElement>(li, "input").disabled = true;
    $<HTMLButtonElement>(li, "button").disabled = true;
    price.textContent += " (sold out)";
  }
  return li;
}

export function renderCatalogue(
  list: HTMLElement,
  products: readonly Product[],
): void {
  list.replaceChildren(...products.map(productItem));
}
