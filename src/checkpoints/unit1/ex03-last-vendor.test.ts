import { lastVendor, rememberVendor } from "../../lib/last-vendor";
import { readMenu } from "../helpers";

const { vendor } = readMenu();
beforeEach(() => localStorage.clear());

test("nothingrememberedyet", () => {
  expect(lastVendor()).toBeUndefined();
});
test("remembersthevendoridacrosscalls", () => {
  rememberVendor(vendor.id);
  expect(lastVendor()).toBe("7c737e75-653f-5210-b357-ab642d777bf6");
});
test("astoragethatthrowsnever breaksthepage", () => {
  const broken = {
    getItem: () => {
      throw new Error("SecurityError");
    },
    setItem: () => {
      throw new Error("QuotaExceededError");
    },
  } as unknown as Storage;
  expect(() => rememberVendor(vendor.id, broken)).not.toThrow();
  expect(lastVendor(broken)).toBeUndefined();
});
