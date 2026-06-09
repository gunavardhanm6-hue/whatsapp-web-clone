"use client";

import { Plus } from "lucide-react";
import { STATUS_UPDATES } from "@/data/contacts-data";
import { UserAvatar } from "@/components/shared/user-avatar";
import { PanelHeader } from "./panel-header";
import { ScrollArea } from "@/components/ui/scroll-area";
import { formatChatTime } from "@/lib/format";
import { cn } from "@/lib/utils";

export function StatusPanel() {
  const unviewed = STATUS_UPDATES.filter((s) => !s.viewed);
  const viewed = STATUS_UPDATES.filter((s) => s.viewed);

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <PanelHeader title="Status" showLogo={false} />

      <ScrollArea className="flex-1">
        <div className="px-4 py-3">
          <button className="flex w-full items-center gap-3 rounded-lg py-2 text-left hover:bg-wa-hover">
            <div className="relative">
              <UserAvatar name="You" size="lg" />
              <span className="absolute bottom-0 right-0 flex h-6 w-6 items-center justify-center rounded-full bg-wa-accent text-white ring-2 ring-wa-sidebar">
                <Plus className="h-4 w-4" />
              </span>
            </div>
            <div>
              <p className="font-medium text-foreground">My status</p>
              <p className="text-sm text-muted-foreground">
                Tap to add status update
              </p>
            </div>
          </button>
        </div>

        {unviewed.length > 0 && (
          <section>
            <h2 className="px-4 py-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Recent updates
            </h2>
            {unviewed.map((status) => (
              <StatusRow key={status.id} status={status} />
            ))}
          </section>
        )}

        {viewed.length > 0 && (
          <section>
            <h2 className="px-4 py-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Viewed updates
            </h2>
            {viewed.map((status) => (
              <StatusRow key={status.id} status={status} viewed />
            ))}
          </section>
        )}
      </ScrollArea>
    </div>
  );
}

function StatusRow({
  status,
  viewed = false,
}: {
  status: (typeof STATUS_UPDATES)[number];
  viewed?: boolean;
}) {
  return (
    <button className="flex w-full items-center gap-3 px-4 py-3 text-left hover:bg-wa-hover">
      <div
        className={cn(
          "rounded-full p-0.5",
          viewed
            ? "bg-muted-foreground/30"
            : "bg-gradient-to-tr from-wa-accent to-green-400"
        )}
      >
        <div className="rounded-full bg-wa-sidebar p-0.5">
          <UserAvatar name={status.contact.name} size="lg" />
        </div>
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate font-medium text-foreground">
          {status.contact.name}
        </p>
        <p className="text-sm text-muted-foreground">
          {formatChatTime(status.timestamp)}
        </p>
      </div>
    </button>
  );
}
