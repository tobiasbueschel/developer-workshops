---
title: Build Your Own Agentic Assistant
description: Hands-on workshop to go from chatbot to agent with Tools (MCP), RAG, HITL, and multimodality.
tags:
  - MCP
  - RAG
  - HITL
  - Multimodal
  - Agents
duration: 75 minutes
---

## Build Your Own Agentic Assistant

![Cover image](/cover_image.png)

---

### Beyond the Chatbot

In this hands-on workshop, we will transform a simple chatbot into an agentic copilot that can think, act, and collaborate using tools (MCP), RAG, and human-in-the-loop safeguards.

**Chatbot, Copilot, Agent?**

- We've all used chatbots: ask a question → get an answer.
- A copilot helps you accomplish tasks in a context.
- An agent can decide which actions to take to achieve a goal.

---

### Analogy

- **A chatbot** is a **helpful librarian** who answers questions about books but can't leave the desk.
- **An agent** is like having a **personal assistant** who can go to different libraries, call experts, use tools, and coordinate multiple tasks to solve your problem—all while you focus on other things.

![Agent Libarian](/agent_libarian.png)

### Today's Goal

- Start with a chatbot and give it superpowers, step by step.
- Leave with a working prototype and a blueprint to build your own agent.

---

### What You'll Learn

- 🏗️ **Building scalable agentic applications**: That are LLM agnostic, highly composable and allow you to focus on what is important
- 📝 **Multimodal Capabilities**: Handle text, images, and code seamlessly
- 🔌 **MCP (Model Context Protocol)**: Connect your AI to external tools and data sources
- 📚 **RAG Integration**: Retrieve and use relevant context for better responses
- 🏭 **Production Patterns**: Best practices for building scalable AI applications

---

### Prerequisites

- Basic knowledge of JavaScript/TypeScript
- Familiarity with React and Next.js
- Understanding of API concepts
- Go ahead and clone the following repository:

```sh
git clone git@github.com:tobiasbueschel/mac-ai-assistant.git
```

---

## Foundational Concepts

### The Evolution 🚀

**Chatbot → Copilot → Agent**

- **Chatbot**: Answers questions based on training data.
- **Copilot**: Helps with tasks in a specific context (e.g., code).
- **Agent**: Autonomously decides what actions to take to achieve a goal.

---

### What is an Agent?

An agent operates in a simple, powerful loop: **Observe → Think → Act**.

- **Observe**: Perceives its environment (user prompts, tools, data)
- **Think**: LLM reasons about what to do next
- **Act**: Executes a tool or responds to the user

**The Augmented LLM**

![Augmented LLM](https://www.anthropic.com/_next/image?url=https%3A%2F%2Fwww-cdn.anthropic.com%2Fimages%2F4zrzovbb%2Fwebsite%2Fd3083d3f40bb2b6f477901cc9a240738d3dd1371-2401x1000.png&w=3840&q=75)

---

### Autonomous Agents

![Autonomous agents](https://www.anthropic.com/_next/image?url=https%3A%2F%2Fwww-cdn.anthropic.com%2Fimages%2F4zrzovbb%2Fwebsite%2F58d9f10c985c4eb5d53798dea315f7bb5ab6249e-2401x1000.png&w=3840&q=75)

---

### Tools & Function Calling

Tools are the agent's hands: functions you expose to the model. Analogy: You give the LLM a phone with a list of contacts. It can't call anyone not on the list, but it can decide who to call and what to say. Example tools could be:

- `getWeather(city: string)`
- `getStockPrice(ticker: string)`
- `updateSlideContent(content: string, slideNumber: number)`

```js
const result = await generateText({
  model: "openai/gpt-4o",
  tools: {
    weather: tool({
      description: "Get the weather in a location",
      inputSchema: z.object({
        location: z.string().describe("The location to get the weather for"),
      }),
      execute: async ({ location }) => ({
        location,
        temperature: 72 + Math.floor(Math.random() * 21) - 10,
      }),
    }),
  },
  prompt: "What is the weather in San Francisco?",
});
```

---

### Agent Patterns (1/5) - Prompt chaining

- **Prompt Chaining**: Break tasks into ordered steps; each LLM call feeds into the next.
- **Gates**: Add checks between steps to keep the process on track.
- **Best for**: Workflows with clear, sequential stages (e.g., content pipelines, data transforms).

![Prompt chaining](https://www.anthropic.com/_next/image?url=https%3A%2F%2Fwww-cdn.anthropic.com%2Fimages%2F4zrzovbb%2Fwebsite%2F7418719e3dab222dccb379b8879e1dc08ad34c78-2401x1000.png&w=3840&q=75)

---

### Agent Patterns (2/5) - Routing

- **Routing**: Directs input to the right task.
- **Separation**: Keeps prompts and logic modular.
- **Decision**: Model chooses workflow branch by context.
- **Best for**: Applications where you need to handle multiple types of requests or tasks, such as chatbots that can answer questions, book appointments, or perform different actions based on user input. Useful when workflows branch based on context or intent.

![Routing](https://www.anthropic.com/_next/image?url=https%3A%2F%2Fwww-cdn.anthropic.com%2Fimages%2F4zrzovbb%2Fwebsite%2F5c0c0e9fe4def0b584c04d37849941da55e5e71c-2401x1000.png&w=3840&q=75)

---

### Agent Patterns (3/5) - Parallelization

- **Parallelization**: LLMs tackle subtasks at once, then combine results.
- **Sectioning**: Split work (e.g., query + moderation) across LLMs.
- **Voting**: Run the same task multiple times for consensus.
- **Best for**: Speed, reliability, or complex decisions needing multiple perspectives. Use when you want faster results or extra confidence.

![Parallelization](https://www.anthropic.com/_next/image?url=https%3A%2F%2Fwww-cdn.anthropic.com%2Fimages%2F4zrzovbb%2Fwebsite%2F406bb032ca007fd1624f261af717d70e6ca86286-2401x1000.png&w=3840&q=75)

---

### Agent Patterns (4/5) - Orchestrator-Workers Pattern

A central LLM (the orchestrator) breaks a task into subtasks, assigns them to worker LLMs, and combines their outputs.

- **Best for**: Complex, open-ended problems where subtasks aren’t known in advance.
- **Examples**: Coding assistants making dynamic, multi-file edits; research tools that gather and synthesize info on demand.

![Orchestrator-workers](https://www.anthropic.com/_next/image?url=https%3A%2F%2Fwww-cdn.anthropic.com%2Fimages%2F4zrzovbb%2Fwebsite%2F8985fc683fae4780fb34eab1365ab78c7e51bc8e-2401x1000.png&w=3840&q=75)

---

### Agent Patterns (5/5) - Evaluator-optimizer

- **Evaluator-optimizer workflow**: One LLM generates, another evaluates and gives feedback in a loop. Improves results when LLMs can both give and act on feedback, like a writer revising drafts.
- **Best for**: Tasks with clear evaluation criteria and where iterative refinement adds value.
- **Examples**: Code review with iterative suggestions and fixes, multi-step document summarization with feedback, refining a generated plan or essay through several critique-improve cycles, or optimizing SQL queries by generating, evaluating, and revising them.

![Evaluator-optimizer](https://www.anthropic.com/_next/image?url=https%3A%2F%2Fwww-cdn.anthropic.com%2Fimages%2F4zrzovbb%2Fwebsite%2F14f51e6406ccb29e695da48b17017e899a6119c7-2401x1000.png&w=3840&q=75)

---

### Human-in-the-Loop

Not all actions should be automatic. HITL asks the user for confirmation before executing critical tools.

Analogy: "Are you sure you want to delete this photo?"

![HITL diagram](https://developers.cloudflare.com/_astro/human-in-the-loop.C2xls7fV_1vt7N8.svg)

---

### Model Context Protocol - Architecture

- **MCP Host**: The AI application that coordinates and manages one or multiple MCP clients
- **MCP Client**: A component that maintains a connection to an MCP server and obtains context from an MCP server for the MCP host to use
- **MCP Server**: A program that provides context to MCP clients either via `STDIO` or `Streamable HTTP` transport

![MCP architecture](/mcp_architecture.png)

---

### Retrieval-Augmented Generation - Architecture

LLMs don't know about your private data or recent events. RAG fixes this.

Analogy: **Closed-book exam (LLM)** → **Open-book exam (RAG)**. We find relevant documents and provide them as context before answering.

![Chunking and embedding](https://ai-sdk.dev/_next/image?url=%2Fimages%2Frag-guide-1.png&w=1920&q=75&dpl=dpl_2AeWzX2S4ucAxzSToeCLBGJ4NQdM)

![Retrieving information](https://ai-sdk.dev/_next/image?url=%2Fimages%2Frag-guide-2.png&w=1920&q=75&dpl=dpl_2AeWzX2S4ucAxzSToeCLBGJ4NQdM)

---

## Let's write some code

### Codebase Tour & Setup

Quick orientation to a typical App Router + AI SDK stack:

- `src/app/api/**` for server API routes
- `src/lib/**` for server-only utilities, tools, retrieval, and embeddings
- `src/components/**` for UI and interactive elements
- Ensure required environment variables and API keys are present

---

### Chat SDK Overview

![Chat SDK Overview](https://chat-sdk.dev/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Farch-simple.c2240b04.png&w=3840&q=75&dpl=dpl_7xn5FPZLt3nVQmQnMN2rg7VwCrxe)

---

### Part I: Giving Your AI Hands (Tools & MCP)

1. Create a new tool that calls a public API (e.g., crypto price, dictionary lookup).
2. Validate inputs with `zod`.
3. Return a concise, typed JSON payload and let the model summarize.

---

We'll implement a simple tool that fetches real-world data and wire it into the model via function calling.

```typescript
import { generateText, tool } from "ai";
import { z } from "zod";
import { openai } from "@ai-sdk/openai";

const getWeather = tool({
  description: "Get current weather for a city",
  parameters: z.object({ city: z.string().min(1) }),
  execute: async ({ city }) => {
    const res = await fetch(
      `https://wttr.in/${encodeURIComponent(city)}?format=j1`,
    );
    if (!res.ok) return { error: "Failed to fetch weather" };
    const data = await res.json();
    const current = data.current_condition?.[0];
    return {
      tempC: current?.temp_C,
      description: current?.weatherDesc?.[0]?.value,
    };
  },
});

const { text, toolResults } = await generateText({
  model: openai("gpt-4o-mini"),
  tools: { getWeather },
  prompt: "Do I need an umbrella in Gurugram today?",
});
```

---

### Part II: Giving Your AI a Brain (RAG & Context)

Ground the agent with custom knowledge!

#### RAG

We'll index custom knowledge and retrieve the most relevant chunks at query time.

```typescript
import { embed } from "ai";
import { openai } from "@ai-sdk/openai";

type Vector = number[];
type Doc = { id: string; text: string; embedding: Vector };
const docs: Doc[] = [];

export async function indexDocuments(texts: string[]) {
  for (const [i, text] of texts.entries()) {
    const { embedding } = await embed({
      model: openai.embedding("text-embedding-3-small"),
      value: text,
    });
    docs.push({ id: String(i), text, embedding });
  }
}

function cosineSimilarity(a: Vector, b: Vector): number {
  const dot = a.reduce((s, v, i) => s + v * b[i], 0);
  const na = Math.sqrt(a.reduce((s, v) => s + v * v, 0));
  const nb = Math.sqrt(b.reduce((s, v) => s + v * v, 0));
  return dot / (na * nb);
}

export async function retrieve(query: string, k = 3) {
  const { embedding } = await embed({
    model: openai.embedding("text-embedding-3-small"),
    value: query,
  });
  return [...docs]
    .map((d) => ({ d, score: cosineSimilarity(embedding, d.embedding) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, k)
    .map((x) => x.d.text);
}
```

---

#### Context

```typescript
import { generateText } from "ai";
import { openai } from "@ai-sdk/openai";

const topK = await retrieve("How do we add a tool?");
const prompt = `Use the following context to answer succinctly.\n\n${topK.join("\n\n")}\n\nQuestion: How do we add a tool?`;

const { text } = await generateText({
  model: openai("gpt-4o-mini"),
  prompt,
});
```

---

### Part III: Adding a Conscience (HITL)

Human-in-the-loop

Ask for confirmation before executing critical tools (e.g., sending email, posting to Slack).

```typescript
import { tool } from "ai";
import { z } from "zod";

export const sendEmail = tool({
  description: "Send an email (requires confirmation)",
  parameters: z.object({
    to: z.string().email(),
    subject: z.string().min(1),
    body: z.string().min(1),
    confirm: z.boolean().default(false),
  }),
  execute: async ({ to, subject, body, confirm }) => {
    if (!confirm) {
      return {
        confirmationRequired: true,
        message: `Send email to ${to} with subject "${subject}"?`,
        preview: body.slice(0, 200),
      } as const;
    }
    // Perform the action here
    return { ok: true } as const;
  },
});
```

UI pattern: If `confirmationRequired` is returned, show a confirmation dialog; on confirm, call the tool again with `confirm: true`.

---

### Bonus: Multi-modality

Demo image understanding

```typescript
import { generateText } from "ai";
import { openai } from "@ai-sdk/openai";

const { text } = await generateText({
  model: openai("gpt-4o-mini"),
  messages: [
    {
      role: "user",
      content: [
        { type: "text", text: "What do you see in this image?" },
        { type: "image", image: "https://example.com/city.jpg" },
      ],
    },
  ],
});
```

---

## The Path Forward

By the end of this workshop, you now have:

- A working plan for an AI copilot prototype
- Understanding of MCP-style tool integration
- RAG retrieval to ground responses
- HITL confirmation for safety
- A taste of multimodal inputs

Next: productionize with evals, observability, and better retrieval.

---

### Resources

- [AI SDK Documentation](https://sdk.vercel.ai/)
- [Model Context Protocol](https://modelcontextprotocol.io/)
- [AI Elements Library](https://github.com/vercel/ai-elements)
- [OpenAI Models Overview](https://platform.openai.com/docs/models)
