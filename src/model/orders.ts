import type { Datetime } from "./catalogue";

export const ORDER_STATUSES = [
      "created",
      "paid",
      "progress",
      "dispatched",
      "delivered",
      "cancelled"
] as const;

export type OrderStatus = (typeof ORDER_STATUSES)[number];

export interface OrderItem {
      product_id: string;
      quantity: number;
      note?: string;
}

export interface Delivery {
      quarter: string;
      landmark?: string;
      phone: string;
}

export interface CreateOrder {
      items: OrderItem[];
      delivery: Delivery;
}

export type Order = CreateOrder & {
      id: string;
      created: Datetime;
      status: OrderStatus;
}

export const formatPhone = (phone: string): string => 
      phone.replace(/^(\d{3})(\d{2})(\d{2})(\d{2})$/, "$1 $2 $3 $4");

export function deliveryLine({quarter, landmark, phone}: Delivery): string {
      const where = landmark === undefined ? quarter : `${quarter}, ${landmark}`;
      return `${where} (${formatPhone(phone)})`;
}
