# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # start dev server at localhost:3000
npm run build    # production build
npm run lint     # eslint
```

No test suite configured.

## Environment

Copy `.env.example` to `.env.local` and set `GROQ_API_KEY` (free key at https://console.groq.com).

## Architecture

Next.js 16 App Router app. Spanish-language chatbot for Tec de Monterrey research lab staff.

**Data flow:**
1. `app/page.tsx` — client component; manages message state, streams responses from `/api/chat`, renders sidebar of predefined questions
2. `app/api/chat/route.ts` — POST handler; calls Groq API (`llama-3.3-70b-versatile`) with streaming, injects system prompt
3. `lib/systemPrompt.ts` — full knowledge base embedded as string; all domain knowledge about clinical/pre-clinical research requirements lives here (NOT in a database)
4. `lib/questions.ts` — array of 25 predefined FAQ questions shown in sidebar
5. `components/ChatMessage.tsx` — renders a single chat bubble (user or assistant)

**Key design decisions:**
- Knowledge base is hardcoded in `systemPrompt.ts`. To update domain knowledge (regulatory requirements, contacts, checklists), edit that file.
- Streaming is plain `ReadableStream` with `text/plain` encoding — not SSE. The client reads raw bytes and accumulates into the last message in state.
- No auth, no persistence — stateless per browser session.
- Tailwind 4 (PostCSS plugin, not the v3 config file).

## Next.js version note

This project uses Next.js 16 which may differ from training data. Check `node_modules/next/dist/docs/` for current API docs before writing routing or data-fetching code.
