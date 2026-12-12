const model = "qwen3.5:9b";

export async function POST(request: Request) {
  const host = request.headers.get("host") ?? "";
  const origin = request.headers.get("origin");
  if (!/^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/i.test(host) ||
      (origin && origin !== "http://" + host && origin !== "https://" + host)) {
    return Response.json({ error: "Local chat is available on localhost." }, { status: 403 });
  }
  const body = await request.json().catch(() => null);
  const messages = body?.messages;
  if (!Array.isArray(messages) || !messages.length || messages.length > 21 ||
      messages.some(m => !m || !["user", "assistant"].includes(m.role) ||
        (m.images !== undefined && (!Array.isArray(m.images) || m.images.length > 12 || m.images.some((image: unknown) => typeof image !== "string" || image.length > 1600000))) ||
        typeof m.content !== "string" || !m.content.trim() || m.content.length > 16000) ||
      messages.at(-1).role !== "user") {
    return Response.json({ error: "Please send a shorter chat message." }, { status: 400 });
  }
  try {
    const result = await fetch("http://127.0.0.1:11434/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: AbortSignal.any([request.signal, AbortSignal.timeout(240000)]),
      body: JSON.stringify({ model, messages: messages.map(({role, content, images}) => ({role, content, images})), stream: false, think: false, options: { num_predict: 768 } }),
    });
    if (!result.ok) throw new Error("Ollama request failed");
    const reply = (await result.json()).message?.content;
    if (typeof reply !== "string" || !reply.trim()) throw new Error("Empty reply");
    return Response.json({ reply });
  } catch {
    return Response.json({ error: "The chat service could not finish the reply. Please try again." }, { status: 503 });
  }
}


