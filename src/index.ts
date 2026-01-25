import { DurableObject } from "cloudflare:workers";
import { Ai } from "@cloudflare/ai";

export interface Env {
  AI: any;
  Chat: DurableObjectNamespace;
}

export class Chat extends DurableObject<Env> {
  async fetch(request: Request) {

    if (request.headers.get("Upgrade") != "websocket") {
      return new Response("Expected WebSocket", { status: 426 });
    }
    const [client, server] = Object.values(new WebSocketPair());
    server.accept();
    server.addEventListener("message", (event) => this.handleMessage(server, event.data));
    return new Response(null, { status: 101, webSocket: client });
  }

  async handleMessage(server: WebSocket, message: any) {
    const userText = typeof message === "string" ? message : new TextDecoder().decode(message);
    
 
    let history = (await this.ctx.storage.get("history")) as any[] || [];
    history.push({ role: "user", content: userText });

    let aiAnswer = "";

    try {

      const ai = new Ai(this.env.AI);
      
      // const response = await ai.run("@cf/meta/llama-3.1-8b-instruct" as any, {
      //   messages: [
      //     { role: "system", content: "You are a helpful System Design Interview Coach. Keep answers concise." },
      //     ...history
      //   ]
      // }) as any;
      const response = await ai.run("@cf/meta/llama-3.1-8b-instruct" as any, {
        messages: [
          { role: "system", content: "You are a helpful System Design Interview Coach. Keep answers concise." },
          ...history
        ],
        max_tokens: 1000 
      }) as any;

      aiAnswer = response.response;

    } catch (err) {

      console.error("AI Connection Failed, switching to Mock Mode:", err);
      
      aiAnswer = " (Simulation Mode) The AI service is currently experiencing high load. \n\n" +
                 "However, I can still guide you! Here is a classic system design question:\n\n" +
                 "**How would you design a Rate Limiter for a high-traffic API?**\n" +
                 "Think about:\n1. Where to store the counters (Redis?)\n2. What algorithm to use (Token Bucket?)";
    }

    server.send(aiAnswer);
    
  
    history.push({ role: "assistant", content: aiAnswer });
    await this.ctx.storage.put("history", history);
  }
}

export default {
  async fetch(request: Request, env: Env) {
    const id = env.Chat.idFromName("interview-room");
    const stub = env.Chat.get(id);
    return stub.fetch(request);
  }
};