"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import type { ChatWidgetProps } from "./ChatWidget";

const DynamicChatWidget = dynamic(
  () => import("./ChatWidget").then((mod) => mod.ChatWidget),
  {
    ssr: false,
  }
);

/**
 * Code-splits `ChatWidget` out of the initial page JS bundle and does not mount
 * it until the page is interactive: after the browser's first idle period, or
 * as soon as the visitor interacts (whichever comes first). The full-page chat
 * (`mode="full"`) mounts immediately because it is the main content there.
 */
export function LazyChatWidget(props: ChatWidgetProps) {
  const [ready, setReady] = React.useState(props.mode === "full");

  React.useEffect(() => {
    if (ready) return;

    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    const events: Array<keyof WindowEventMap> = [
      "pointerdown",
      "keydown",
      "touchstart",
      "scroll",
    ];

    let idleId = 0;
    let timerId = 0;
    const cleanup = () => {
      events.forEach((e) => window.removeEventListener(e, activate));
      if (idleId) w.cancelIdleCallback?.(idleId);
      if (timerId) window.clearTimeout(timerId);
    };
    function activate() {
      cleanup();
      setReady(true);
    }

    events.forEach((e) =>
      window.addEventListener(e, activate, { once: true, passive: true })
    );
    if (typeof w.requestIdleCallback === "function") {
      idleId = w.requestIdleCallback(activate, { timeout: 4000 });
    } else {
      timerId = window.setTimeout(activate, 2500);
    }

    return cleanup;
  }, [ready]);

  if (!ready) return null;
  return <DynamicChatWidget {...props} />;
}

export default LazyChatWidget;
