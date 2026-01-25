# 🤖 Cloudflare AI System Design Coach

![Cloudflare Workers](https://img.shields.io/badge/Cloudflare-Workers-orange?style=flat-square&logo=cloudflare)
![Llama 3](https://img.shields.io/badge/AI-Llama%203.1-blue?style=flat-square&logo=meta)
![TypeScript](https://img.shields.io/badge/Language-TypeScript-blue?style=flat-square&logo=typescript)
![React](https://img.shields.io/badge/Frontend-React-61DAFB?style=flat-square&logo=react)
![Status](https://img.shields.io/badge/Status-Deployed-success?style=flat-square)

**A full-stack, serverless AI Agent that acts as a Senior Staff Engineer to help users practice System Design interviews.**

---

## 📖 The Motivation
*Why build another chatbot?*

Most AI tutorials use simple HTTP polling (Request -> Response). While easy to build, this creates a slow, robotic user experience. For a high-stakes scenario like a mock interview, latency matters.

I built the **System Design Coach** to demonstrate how to build **stateful, real-time AI applications** on the Edge. By leveraging **Cloudflare Durable Objects**, this application maintains a persistent connection and "memory" of the conversation, allowing for a natural, back-and-forth dialogue without the overhead of external databases.

## ✨ Key Features

* **⚡ True Real-Time Communication:** Abandoned standard REST APIs in favor of **Native WebSockets** for instant, bi-directional message streaming.
* **🧠 Intelligent Coaching:** Integrated **Llama 3.1 8B** (via Workers AI) to simulate a tough interviewer who asks probing follow-up questions.
* **💾 Persistent Context:** Uses **Durable Objects** to store chat history within the edge node itself, ensuring the AI remembers previous answers.
* **🛡️ Production Resilience:** Implemented a **"Safety Net"** architecture. If the AI model hits a rate limit or times out, the system gracefully degrades to a "Simulation Mode" to keep the application usable.

---

## 🛠️ Architecture & Tech Stack

This project is hosted entirely on the **Cloudflare Developer Platform**.

| Component | Technology | Reasoning |
| :--- | :--- | :--- |
| **Runtime** | Cloudflare Workers | Instant cold starts (0ms) and global low-latency distribution. |
| **Compute & State** | **Durable Objects** | The core differentiator. It bundles the WebSocket server and the SQLite storage into a single, consistent unit of compute. |
| **AI Inference** | **Workers AI** | Running `@cf/meta/llama-3.1-8b-instruct` directly on Cloudflare's GPUs eliminates network hops to external AI providers. |
| **Frontend** | React + Vite | A lightweight, responsive UI that establishes the WebSocket handshake. |
| **Language** | TypeScript | Ensures type safety across the full stack (shared interfaces between Worker and UI). |

---

## 🚀 Getting Started

### Prerequisites
* Node.js (v18 or later)
* Cloudflare Account (Free tier works perfectly)

## Quick Start
### 1. Clone the Repository
```bash
git clone [https://github.com/YOUR_USERNAME/cf_ai_system_design_coach.git](https://github.com/YOUR_USERNAME/cf_ai_system_design_coach.git)
cd cf_ai_system_design_coach


### 2. Install dependencies:
```bash
npm install
```

### 3. Run locally:

```bash
npm run dev
```

5. Deploy To Production:

```bash
npm run deploy
```

## Project Structure

```
├── src/
│   ├── index.ts        # BACKEND: The Durable Object & Worker logic
│   ├── App.tsx         # FRONTEND: React Chat Interface
│   ├── main.tsx        # React Entry point
│   └── vite-env.d.ts   # TypeScript definitions
├── wrangler.jsonc      # Cloudflare binding configuration
├── package.json        # Dependencies
└── PROMPTS.md          # Log of AI prompts used (Transparency Report)
```

