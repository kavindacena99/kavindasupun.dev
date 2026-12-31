const origin = "https://www.kavindasupun.dev";
const headers = {
  "Access-Control-Allow-Origin": origin,
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Cache-Control": "no-store",
};

export default {
  async fetch(request, env) {
    const respond = (status) =>
      Response.json({ accepted: status === 202 }, { status, headers });
    if (request.headers.get("Origin") !== origin) return respond(403);
    if (new URL(request.url).pathname !== "/") return respond(404);
    if (request.method === "OPTIONS")
      return new Response(null, { status: 204, headers });
    if (request.method !== "POST") return respond(405);
    if (request.headers.get("Content-Type") !== "application/json")
      return respond(415);
    if (!env.TURNSTILE_SECRET_KEY || !env.DESTINATION_EMAIL || !env.EMAIL)
      return respond(503);
    if (Number(request.headers.get("Content-Length")) > 65536)
      return respond(413);
    const data = await request.json().catch(() => null);
    if (
      typeof data?.brief !== "string" ||
      !data.brief.trim() ||
      data.brief.length > 12000 ||
      typeof data.token !== "string" ||
      !data.token ||
      data.token.length > 2048 ||
      typeof data.reply !== "string" ||
      data.reply.length > 254 ||
      !/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(data.reply)
    )
      return respond(400);

    try {
      const verification = await fetch(
        "https://challenges.cloudflare.com/turnstile/v0/siteverify",
        {
          method: "POST",
          body: new URLSearchParams({
            secret: env.TURNSTILE_SECRET_KEY,
            response: data.token,
          }),
        },
      );
      if (!verification.ok) return respond(503);
      const result = await verification.json();
      if (
        !result.success ||
        result.hostname !== new URL(origin).hostname ||
        result.action !== "project"
      ) {
        return respond(403);
      }
      await env.EMAIL.send({
        from: "hello@kavindasupun.dev",
        to: env.DESTINATION_EMAIL,
        replyTo: data.reply,
        subject: "Project enquiry",
        text: data.brief,
      });
      return respond(202);
    } catch {
      return respond(502);
    }
  },
};
