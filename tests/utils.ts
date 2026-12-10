import http from "node:http";
import type { AddressInfo } from "node:net";
import { after, test } from "node:test";
import assert from "node:assert/strict";
import * as cheerio from "cheerio";
import handler from "serve-handler";

const uri = process.env.URI;
function isValidUri(value: string | undefined): value is string {
  return /^https?:\/\//.test(value ?? "");
}

export const testRedirects = isValidUri(uri);
let server: http.Server | undefined;
after(() => server?.close());

function serverUri(srv: http.Server): string {
  return `http://localhost:${(srv.address() as AddressInfo).port}`;
}

/**
 * This file works in 2 modes.
 * For unit tests, it starts a local server on a free port
 * and returns the URI for testing. The server gets stopped at the end of the
 * test suite.
 *
 * For integration testing a running instance
 * (could be local, stage, production), set the environment variable URI
 * to the base URI the tests should hit, and that will be used instead.
 */
export async function getUri(): Promise<string> {
  if (isValidUri(uri)) {
    return uri;
  }
  if (server) {
    return serverUri(server);
  }
  const publicDir = new URL("../public", import.meta.url).pathname;
  const srv = http.createServer((req, res) =>
    handler(req, res, { public: publicDir })
  );
  server = srv;
  await new Promise<void>(resolve => srv.listen(0, resolve));
  return serverUri(srv);
}

export async function get(
  uriPath: string,
  init: RequestInit = {}
): Promise<Response> {
  return fetch(new URL(uriPath, await getUri()), init);
}

interface TestUriOptions {
  description?: string;
  selectors?: string[];
  match?: (string | RegExp)[];
  code?: number;
}

export function testUri(
  uriPath: string,
  { description = "", selectors = [], match = [], code = 200 }: TestUriOptions = {}
): void {
  test(description || uriPath, async () => {
    const res = await get(uriPath);
    assert.equal(res.status, code, `Path ${uriPath} status`);
    const text = await res.text();
    if (res.headers.get("content-type")?.includes("text/html")) {
      const $ = cheerio.load(text);
      for (const selector of selectors) {
        assert.ok(
          $(selector).length > 0,
          `Path ${uriPath} missing selector ${selector}`
        );
      }
    }
    for (const pattern of match) {
      assert.match(
        text,
        typeof pattern === "string" ? new RegExp(RegExp.escape(pattern)) : pattern
      );
    }
  });
}
