---
name: whatsapp-ui
description: >-
  Build and extend a WhatsApp Web-inspired messaging UI with Next.js, React,
  TypeScript, Tailwind CSS, and Shadcn UI. Use when creating, modifying, or
  debugging the chat sidebar, conversation window, message bubbles, typing
  indicators, dark mode, local storage persistence, or responsive mobile/desktop
  layouts for this project.
---

# WhatsApp Web UI Clone

## Project Goal

Build a responsive WhatsApp Web-inspired messaging interface without a backend. Demonstrate frontend skills: component architecture, state management, responsive design, and local persistence.

## Tech Stack

| Layer | Choice |
|-------|--------|
| Framework | Next.js (App Router), React, TypeScript |
| Styling | Tailwind CSS, Shadcn UI |
| Icons | Lucide React, React Icons |
| State | React Context API |
| Persistence | Browser Local Storage |
| Utilities | clsx, tailwind-merge |

## Project Structure

```
src/
├── app/                    # Pages and layouts
├── components/
│   ├── sidebar/            # Sidebar, ChatList, SearchBar
│   ├── chat/               # ChatWindow, ChatHeader, MessageBubble, MessageInput
│   └── shared/             # Avatar, ThemeToggle, common UI
├── context/                # ChatContext (global state)
├── hooks/                  # useLocalStorage, custom hooks
├── data/                   # Mock chats and messages
├── types/                  # Chat, Message, User types
└── lib/                    # cn(), formatters, helpers
```

## Core Features Checklist

### Chat Sidebar
- [ ] User profile section
- [ ] Search contacts
- [ ] Recent conversations list
- [ ] Last message preview
- [ ] Unread count badges
- [ ] Active chat highlighting

### Chat Window
- [ ] Header with contact info, avatar, online status
- [ ] Conversation history
- [ ] Auto-scroll to latest message
- [ ] Empty state when no chat selected

### Messaging
- [ ] Incoming/outgoing message bubbles
- [ ] Timestamps
- [ ] Status indicators: Sent → Delivered → Read (simulated)
- [ ] Smooth scrolling

### Message Input
- [ ] Text input, emoji button (UI only), attachment button (UI only), send button
- [ ] Typing indicator simulation on input focus

### UX
- [ ] Dark/light mode (persisted in localStorage)
- [ ] Responsive: desktop side-by-side, mobile separate views with navigation
- [ ] Smooth transitions and animations
- [ ] All chat data persists across refresh

## Implementation Patterns

### State Management

Use a single `ChatProvider` context exposing:
- `chats`, `activeChatId`, `setActiveChatId`
- `sendMessage(chatId, text)`
- `searchQuery`, `setSearchQuery`
- `filteredChats` (derived from search)

Hydrate from localStorage on mount; persist on every state change.

### Message Status Simulation

After sending a message, advance status with timeouts:
1. `sent` — immediate
2. `delivered` — ~800ms
3. `read` — ~2000ms

### Typing Indicator

Show animated dots in chat header or above input when user focuses/types in the message field. Hide after 2s of inactivity or on send.

### Responsive Layout

| Breakpoint | Behavior |
|------------|----------|
| Desktop (`lg+`) | Sidebar + chat window side-by-side |
| Mobile (`<lg`) | Show sidebar OR chat window; back button returns to list |

### WhatsApp Color Tokens

```css
/* Light */
--wa-sidebar: #f0f2f5;
--wa-chat-bg: #efeae2;
--wa-sent: #d9fdd3;
--wa-received: #ffffff;
--wa-accent: #00a884;

/* Dark */
--wa-sidebar: #111b21;
--wa-chat-bg: #0b141a;
--wa-sent: #005c4b;
--wa-received: #202c33;
```

Use Tailwind `dark:` variants and CSS variables in `globals.css`.

### Component Conventions

- Client components: `"use client"` for interactive UI
- Props typed with interfaces from `src/types/`
- Use `cn()` from `src/lib/utils.ts` for class merging
- Avatar: initials fallback when no image URL
- Timestamps: relative for today, date for older messages

## User Flow

1. User opens app → sidebar + empty chat area
2. User searches contacts → list filters
3. User selects conversation → history loads, active highlight
4. User sends message → instant bubble + status progression
5. Refresh → all data restored from localStorage

## Do Not

- Add a backend or real WebSocket
- Over-engineer state (Context is sufficient)
- Skip mobile responsive behavior
- Commit `.env` or secrets

## Verification

```bash
npm run build    # Must pass
npm run dev      # Manual: send message, refresh, toggle theme, test mobile width
```
