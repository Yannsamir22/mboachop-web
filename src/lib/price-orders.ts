import { priceIndex, totals } from "../basket/totals";
import type { OrderStatus } from "../model/orders";
import { loadShop, type Loaded } from "./load-shop";
import { formatFcfa } from "./money";

export interface PricedOrder {
  created: string;
  status: OrderStatus;
  total: number;
}

export async function priceOrders(
  fetchFn: typeof fetch = fetch,
): Promise<Loaded<PricedOrder[]>> {
  const shop = await loadShop(fetchFn);
  // Implementation for fetching price orders would go here
  if (!shop.ok) return shop;
  const prices = priceIndex(shop.data.products);
  const rows = shop.data.orders.map(({ created, status, items }) => {
    const basket = items.map((item) => ({
      productId: item.product_id,
      quantity: item.quantity,
    }));
    return { created, status, total: totals(basket, prices).total };
  });
  rows.sort((a, b) => a.created.localeCompare(b.created)); // Sort by created date
  return { ok: true, data: rows };
}

export const row = (o: PricedOrder): string =>
  `${o.created} ${o.status.padEnd(10)} ${formatFcfa(o.total)}`;
