import assert from "node:assert/strict";
import { once } from "node:events";
import { readFile, readdir } from "node:fs/promises";
import http from "node:http";
import test from "node:test";
import { createServer as createViteServer } from "vite";

test("Vite accepts Alibaba SPI sandbox previews and rejects unrelated hosts", async (t) => {
  const vite = await createViteServer({
    server: { middlewareMode: true, watch: null, hmr: false, preTransformRequests: false },
    optimizeDeps: { noDiscovery: true },
  });
  t.after(() => vite.close());
  const server = http.createServer(vite.middlewares);
  t.after(() => server.close());
  await once(server.listen(0, "127.0.0.1"), "listening");
  const { port } = server.address();

  for (const [host, status] of [
    ["s-abc-123-subproxy-web.ei-proxy.qwenwork.cn", 200],
    ["demo.muleusercontent.com", 200],
    ["demo.qwenworkusercontent.cn", 200],
    ["demo.qwenworkusercontent.com", 200],
    ["other.qwenwork.cn", 403],
    ["fakeei-proxy.qwenwork.cn", 403],
    ["s-abc-123-subproxy-web.ei-proxy.qwenwork.cn.example.org", 403],
  ]) {
    const request = http.get({ host: "127.0.0.1", port, headers: { Host: host } });
    const [response] = await once(request, "response");
    response.resume();
    assert.equal(response.statusCode, status, host);
  }
});

const projectRoot = new URL("../", import.meta.url);

test("build emits a publishable static QW Page", async () => {
  const html = await readFile(new URL("dist/index.html", projectRoot), "utf8");
  const assets = await readdir(new URL("dist/assets/", projectRoot));

  assert.match(html, /<div id="root"><\/div>/);
  assert.doesNotMatch(html, /\/src\/main\.tsx/);
  assert.ok(assets.some((file) => file.endsWith(".js")));
  assert.ok(assets.some((file) => file.endsWith(".css")));
});
