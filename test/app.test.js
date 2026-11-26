const test = require("node:test");
const assert = require("node:assert");
const http = require("node:http");
const app = require("../app");

test("GET / returns status 200 and expected body", async () => {
  const server = http.createServer(app);

  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address();

  try {
    const response = await fetch(`http://127.0.0.1:${port}/`);
    const text = await response.text();

    assert.strictEqual(response.status, 200);
    assert.strictEqual(text, "Hello from GitHub Actions!");
  } finally {
    server.close();
  }
});