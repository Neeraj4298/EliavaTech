"use client";

import * as React from "react";
import { MessageSquare, X } from "lucide-react";

export interface ChatLauncherGroupProps {
  open: boolean;
  onToggle: () => void;
  launcherRef: React.RefObject<HTMLButtonElement | null>;
}

export function ChatLauncherGroup({
  open,
  onToggle,
  launcherRef,
}: ChatLauncherGroupProps) {
  const handleLauncherClick = () => {
    onToggle();
  };

  return (
    <div className="relative flex items-end">
      <button
        ref={launcherRef}
        type="button"
        onClick={handleLauncherClick}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label={
          open ? "Close EliavaTech assistant" : "Open EliavaTech assistant"
        }
        className="inline-flex h-11 items-center gap-2 rounded-input border border-border bg-surface px-4 text-small font-medium text-text shadow-[var(--shadow-card)] transition-colors duration-150 hover:border-text-muted/40 hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        {open ? (
          <>
            <X strokeWidth={1.75} className="h-4 w-4 text-text-muted" />
            <span>Close</span>
          </>
        ) : (
          <>
            <MessageSquare strokeWidth={1.75} className="h-4 w-4 text-primary" />
            <span>Chat</span>
          </>
        )}
      </button>
    </div>
  );
}

export default ChatLauncherGroup;
