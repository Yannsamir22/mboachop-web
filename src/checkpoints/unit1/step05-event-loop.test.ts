// @vitest-environment node
import { addToBasketClicked } from "../lab/event-loop.ts";
import { payClicked } from "../lab/pay.ts";

test("sync code, then microtasks, then the next task", async () => {
  const lines: string[] = [];
  const done = addToBasketClicked((line) => lines.push(line));
  expect(lines).toEqual(["handler: start", "handler: end"]);
  await done;
  console.log(lines.join("\n"));
  expect(lines).toEqual([
    "handler: start",
    "handler: end",
    "microtask: basket saved",
    "microtask: badge updated",
    "task: send analytics ping",
  ]);
});

test("the order of a click with an await inside", async () => {
  const lines: string[] = [];
  const done = payClicked((line) => lines.push(line));
  lines.push("caller: continues");

  await done;
  await new Promise((resolve) => setTimeout(resolve, 0));
  // #region answer
  expect(lines).toEqual([
    "tap: pay",
    "caller: continues",
    "microtask: disable button",
    "after await: request sent",
    "handler: end",
    "then: receipt drafted",
    "timer: show spinner",
  ]);
});
