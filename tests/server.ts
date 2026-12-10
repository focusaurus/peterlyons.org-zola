import http from "node:http";
import handler from "serve-handler";

export async function start(port: number): Promise<http.Server> {
  const publicDir = new URL("../static", import.meta.url).pathname;
  const server = http.createServer((req, res) =>
    handler(req, res, { public: publicDir })
  );
  await new Promise<void>(resolve => server.listen(port, resolve));
  console.log("HTTP server running on port", port);
  return server;
}

if (import.meta.main) {
  await start(Number(process.env.PORT));
}
