# WhatsApp Web UI Clone

A responsive WhatsApp Web-inspired messaging interface built with Next.js, React, and TypeScript. Frontend-only — no backend required.

## Features

- Chat sidebar with search, unread badges, and active chat highlighting
- Real-time-style messaging with sent / delivered / read status simulation
- Typing indicator animation
- Dark and light mode (persisted)
- Local Storage persistence across page refresh
- Responsive layout (desktop side-by-side, mobile navigation)
- Per-chat wallpaper themes
- Status, Contacts, and Call History pages

## Tech Stack

- **Next.js 15** (App Router)
- **React 19** + **TypeScript**
- **Tailwind CSS v4**
- **Shadcn UI** pattern (Radix UI primitives)
- **React Context API** for state management
- **next-themes** for dark mode
- **Lucide React** + **React Icons**

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run start` | Run production server |
| `npm run lint` | Run ESLint |

## Project Structure

```
src/
├── app/              # Next.js pages and global styles
├── components/
│   ├── sidebar/      # Chats, Status, Contacts, Calls panels
│   ├── chat/         # Chat window, messages, input
│   ├── shared/       # Avatar, theme toggle, logo
│   └── ui/           # Reusable UI primitives
├── context/          # ChatProvider (global state)
├── hooks/            # useLocalStorage
├── data/             # Mock chats, contacts, call logs
├── types/            # TypeScript interfaces
└── lib/              # Utilities and helpers
```

## License

MIT
