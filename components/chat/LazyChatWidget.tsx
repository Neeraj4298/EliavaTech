"use client";

import * as React from "react";
import { ChatWidget, type ChatWidgetProps } from "./ChatWidget";

export function LazyChatWidget(props: ChatWidgetProps) {
  return <ChatWidget {...props} />;
}

export default LazyChatWidget;
