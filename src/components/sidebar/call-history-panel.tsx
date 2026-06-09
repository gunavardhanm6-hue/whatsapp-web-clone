"use client";

import { Phone, PhoneIncoming, PhoneOutgoing, PhoneMissed } from "lucide-react";
import { CALL_LOGS } from "@/data/contacts-data";
import type { CallLogEntry, CallType } from "@/types";
import { UserAvatar } from "@/components/shared/user-avatar";
import { PanelHeader } from "./panel-header";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import {
  formatCallDateLabel,
  formatMessageTime,
  formatCallDuration,
} from "@/lib/format";
import { cn } from "@/lib/utils";

function CallTypeIcon({ type }: { type: CallType }) {
  const className = "h-4 w-4 shrink-0";
  if (type === "incoming") {
    return <PhoneIncoming className={cn(className, "text-wa-accent")} />;
  }
  if (type === "outgoing") {
    return <PhoneOutgoing className={cn(className, "text-wa-accent")} />;
  }
  return <PhoneMissed className={cn(className, "text-red-500")} />;
}

function groupCallsByDate(logs: CallLogEntry[]) {
  const groups: { label: string; items: CallLogEntry[] }[] = [];
  let currentLabel = "";

  for (const log of logs) {
    const label = formatCallDateLabel(log.timestamp);
    if (label !== currentLabel) {
      currentLabel = label;
      groups.push({ label, items: [] });
    }
    groups[groups.length - 1].items.push(log);
  }

  return groups;
}

export function CallHistoryPanel() {
  const groups = groupCallsByDate(CALL_LOGS);

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <PanelHeader title="Calls" showLogo={false} />

      <ScrollArea className="flex-1">
        {groups.map((group) => (
          <section key={group.label}>
            <h2 className="sticky top-0 bg-wa-sidebar px-4 py-2 text-xs font-medium text-muted-foreground">
              {group.label}
            </h2>
            {group.items.map((log) => (
              <CallLogRow key={log.id} log={log} />
            ))}
          </section>
        ))}
      </ScrollArea>
    </div>
  );
}

function CallLogRow({ log }: { log: CallLogEntry }) {
  return (
    <div className="flex items-center gap-3 px-4 py-3 hover:bg-wa-hover">
      <UserAvatar name={log.contact.name} size="lg" />
      <div className="min-w-0 flex-1">
        <p
          className={cn(
            "truncate font-medium",
            log.type === "missed" ? "text-red-500" : "text-foreground"
          )}
        >
          {log.contact.name}
        </p>
        <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <CallTypeIcon type={log.type} />
          <span>
            {formatMessageTime(log.timestamp)}
            {log.duration !== undefined &&
              ` · ${formatCallDuration(log.duration)}`}
          </span>
        </div>
      </div>
      <Button variant="icon" size="icon" aria-label={`Call ${log.contact.name}`}>
        <Phone className="h-5 w-5 text-wa-accent" />
      </Button>
    </div>
  );
}
