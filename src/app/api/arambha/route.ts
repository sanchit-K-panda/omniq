import { streamArambha } from "@/lib/gemini";
import type { ArambhaApiMessage } from "@/lib/types";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { messages?: ArambhaApiMessage[] };

    if (!Array.isArray(body.messages) || body.messages.length === 0) {
      return Response.json({ error: "Messages are required." }, { status: 400 });
    }

    const encoder = new TextEncoder();
    const stream = new ReadableStream({
      async start(controller) {
        try {
          await streamArambha(body.messages as ArambhaApiMessage[], (chunk) => {
            controller.enqueue(encoder.encode(chunk));
          });
          controller.close();
        } catch (error: unknown) {
          const err = error as { message?: string; status?: unknown };
          console.error("Arambha Stream Error Detail:", {
            message: err.message,
            status: err.status,
            model: body.messages?.length ? "stream-error" : "init-error",
          });
          controller.enqueue(
            encoder.encode(
              "[General]\n\n**Ārambha is temporarily unavailable.**\nPlease retry in a moment.\nFOLLOW_UPS: [\"Try again now?\", \"Show me a shorter answer\", \"Can you summarize this in bullets?\"]",
            ),
          );
          controller.close();
        }
      },
    });

    return new Response(stream, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-cache, no-transform",
      },
    });
  } catch (error) {
    console.error("Arambha API Error:", error);
    return Response.json({ error: "Invalid request payload." }, { status: 400 });
  }
}
