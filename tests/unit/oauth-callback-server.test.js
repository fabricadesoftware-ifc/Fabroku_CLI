import test from "node:test";
import assert from "node:assert/strict";
import { findFreePort, waitForOAuthCallback } from "../../lib/infrastructure/auth/oauth-callback-server.js";

test("página de erro do login escapa HTML vindo da URL", async () => {
  const port = await findFreePort();
  const callback = waitForOAuthCallback({ port, timeoutMs: 5_000 });
  const payload = "<script>alert(1)</script>";

  const res = await fetch(`http://localhost:${port}/callback?error=x&message=${encodeURIComponent(payload)}`);
  const html = await res.text();

  assert.ok(!html.includes(payload));
  assert.ok(html.includes("&lt;script&gt;alert(1)&lt;/script&gt;"));
  assert.equal((await callback).message, payload);
});
