"use client";

import { useState, useMemo } from "react";
import { ALL_CONTACTS } from "@/data/contacts-data";
import { UserAvatar } from "@/components/shared/user-avatar";
import { PanelHeader } from "./panel-header";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Search } from "lucide-react";

export function ContactsPanel() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    if (!query.trim()) return ALL_CONTACTS;
    const q = query.toLowerCase();
    return ALL_CONTACTS.filter((c) => c.name.toLowerCase().includes(q));
  }, [query]);

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <PanelHeader title="Contacts" showLogo={false} />

      <div className="relative px-3 pb-2">
        <Search className="absolute left-6 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search contacts"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="h-9 rounded-lg border-none bg-wa-header pl-10 text-sm focus-visible:ring-0"
        />
      </div>

      <ScrollArea className="flex-1">
        <p className="px-4 py-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {filtered.length} contacts
        </p>
        {filtered.map((contact) => (
          <button
            key={contact.id}
            className="flex w-full items-center gap-3 px-4 py-3 text-left hover:bg-wa-hover"
          >
            <UserAvatar
              name={contact.name}
              size="lg"
              showOnline
              isOnline={contact.status === "online"}
            />
            <div className="min-w-0 flex-1 border-b border-border/50 pb-3">
              <p className="truncate font-medium text-foreground">
                {contact.name}
              </p>
              <p className="truncate text-sm text-muted-foreground">
                {contact.status === "online"
                  ? "online"
                  : contact.lastSeen ?? "offline"}
              </p>
            </div>
          </button>
        ))}
      </ScrollArea>
    </div>
  );
}
