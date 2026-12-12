import { formatFcfa } from "../lib/money";

export type Money = number; // scalar Money: whole FCFA, never negative, never fractional
export type Datetime = string; // ISO 8601, UTC, e.g. "2024-01-02T15:04:05Z"
export type Portion = "SINGLE" | "DOUBLE" | "FAMILY"; // portion of a meal, for pricing
export type MeasureUnit = "GRAM" | "KILOGRAM" | "LITRE" | "PIECE" | "BUNCH" | "BASKET"; // unit of measure for a product

// ProductInterface in the SDL
interface Base {
      id: string;
      name: string;
      priceFcfa: Money;
      vendor_id: string;
      available: boolean;
      lastUpdated: Datetime;
}

export interface MealIngredient {
      ingredient_id: string;
      quantity: number;
      unit: MeasureUnit;
}

export interface Meal extends Base {
      type: "Meal";
      portion: Portion;
      ingredients: MealIngredient[];
      spicy: boolean;
      servedHot: boolean;
}

export interface Produce extends Base {
      type: "Produce";
      unit: MeasureUnit;
      origin: string | null;
      organic: boolean;

}

// union Product = Meal | Produce
export type Product = Meal | Produce;

const UNIT_LABEL: Record<MeasureUnit, string> = {
      KILOGRAM: "kg",
      GRAM: "g",
      LITRE: "litre",
      PIECE: "piece",
      BUNCH: "bunch",
      BASKET: "basket",
};

export function describeProduct(product: Product): string {
      const price = formatFcfa(product.priceFcfa);
      switch (product.type) {
            case "Meal":
                  // here product is a Meal: portion and spicy exists
                  const spicy = product.spicy ? ", spicy" : "";
                  return `${product.name} (${product.portion}${spicy}): ${price}`;
            case "Produce":
                  // here product is a Produce: unit and origin exists
                  const from = product.origin ? `, ${product.origin}` : "";
                  const unit = UNIT_LABEL[product.unit];
                  return `${product.name} (per ${unit}${from}): ${price}`;
      }
}