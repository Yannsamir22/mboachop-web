import type { ViteDevServer } from "vite";
import { MENU_URL } from "../../lib/menu";
import { isStillFresh } from "../../lib/revalidate";
import { startDevServer } from "../dev-server";

let origin = "";
let server: ViteDevServer;
beforeAll(async () => ({ origin, server } = await startDevServer()));
afterAll(() => server.close());

test("The ETag of the copy we hold: still fresh (304)", async () => {
  const first = await fetch(origin + MENU_URL);
  const etag = first.headers.get("etag") ?? "";
  expect(await isStillFresh(origin + MENU_URL, etag)).toBe(true);
});

test("an old ETag: the server sends the menu again (200", async () => {
  expect(await isStillFresh(origin + MENU_URL, 'w/"0-0"')).toBe(false);
});
