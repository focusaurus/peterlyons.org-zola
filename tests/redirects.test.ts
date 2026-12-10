import fs from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";
import { get, testRedirects } from "./utils.ts";

const redirects = fs.readFileSync(
  new URL("../static/_redirects", import.meta.url),
  "utf-8"
);

for (const line of redirects.split("\n")) {
  if (!line.trim() || line.startsWith("#")) {
    continue;
  }
  const [from, to] = line.split(/\s+/);
  test(
    `redirect ${from} to ${to}`,
    { skip: !testRedirects && "set URI env var to test redirects" },
    async () => {
      const res = await get(from, { redirect: "manual" });
      assert.equal(res.status, 301);
      assert.equal(res.headers.get("location"), to);
    }
  );
}
