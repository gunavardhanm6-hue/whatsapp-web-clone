# WhatsApp Web UI Clone — Agent Guide

## Overview

Frontend-only WhatsApp Web clone for interview/portfolio demonstration. No backend.

## Stack

Next.js (App Router) · React · TypeScript · Tailwind CSS · Shadcn UI · Lucide React · React Context · Local Storage

## Architecture

```
ChatProvider (Context)
  ├── Sidebar (profile, search, chat list)
  └── ChatWindow (header, messages, input)
        └── MessageBubble (sent/received, status, timestamp)
```

## Key Files

| Path | Purpose |
|------|---------|
| `src/context/chat-context.tsx` | Global chat state + localStorage sync |
| `src/hooks/use-local-storage.ts` | Generic persistence hook |
| `src/data/mock-data.ts` | Seed conversations |
| `src/types/index.ts` | Chat, Message, User types |
| `src/components/chat/chat-window.tsx` | Main conversation view |
| `src/components/sidebar/sidebar.tsx` | Left panel |

## Conventions

- **Client components** for all interactive UI (`"use client"`)
- **Types** in `src/types/` — never inline complex interfaces in components
- **Styling** — Tailwind + `cn()` helper; WhatsApp green `#00a884` for accents
- **Dark mode** — `next-themes` with `class` strategy; persist preference
- **Mobile** — `< lg`: toggle between list and chat via `showChat` state; back button in header
- **Messages** — simulate Sent → Delivered → Read with `setTimeout`
- **Typing** — show indicator when input focused; hide on blur or after idle

## Feature Requirements

All items from the project spec must work:
- Sidebar search, unread badges, active highlight
- Message bubbles with timestamps and status icons
- Empty state, auto-scroll, typing animation
- Theme toggle with persistence
- Data survives page refresh

## When Modifying

1. Read `src/context/chat-context.tsx` first — most logic lives here
2. Keep components presentational; lift state to context
3. Match existing naming: `Chat`, `Message`, `MessageStatus`
4. Run `npm run build` before finishing

## Skill Reference

For detailed implementation patterns, read `.cursor/skills/whatsapp-ui/SKILL.md`.
