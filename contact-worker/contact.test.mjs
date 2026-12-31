import test from "node:test";
import assert from "node:assert/strict";
import worker from "./index.mjs";

test("verify the challenge and send only to the configured inbox", async (t) => {
  const messages = [];
  const env = {
    DESTINATION_EMAIL: "owner@example.org",
    TURNSTILE_SECRET_KEY: "test",
    EMAIL: { send: async (message) => messages.push(message) },
  };
  const challenge = {
    success: true,
    hostname: "www.kavindasupun.dev",
    action: "project",
  };
  t.mock.method(globalThis, "fetch", async () => Response.json(challenge));
  const submit = (reply = "visitor@example.org") =>
    worker.fetch(
      new Request("https://contact.kavindasupun.dev/", {
        method: "POST",
        headers: {
          Origin: "https://www.kavindasupun.dev",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          brief: "Example project",
          token: "test",
          reply,
          to: "other@example.org",
        }),
      }),
      env,
    );
  assert.equal((await submit("bad\r\nBcc: other@example.org")).status, 400);
  challenge.success = false;
  assert.equal((await submit()).status, 403);
  challenge.success = true;
  challenge.hostname = "other.example.org";
  assert.equal((await submit()).status, 403);
  assert.equal(messages.length, 0);
  challenge.hostname = "www.kavindasupun.dev";
  assert.equal((await submit()).status, 202);
  assert.equal(messages[0].to, env.DESTINATION_EMAIL);
  assert.equal(messages[0].replyTo, "visitor@example.org");
  env.EMAIL.send = async () => {
    throw new Error("Unavailable");
  };
  assert.equal((await submit()).status, 502);
});
