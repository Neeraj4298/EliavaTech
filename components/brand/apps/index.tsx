import * as React from "react";
import type { HeroAppId } from "@/content/home";
import { WhatsAppMark, type AppMarkSvgProps } from "./WhatsAppMark";
import { GoogleCalendarMark } from "./GoogleCalendarMark";
import { GoogleMeetMark } from "./GoogleMeetMark";
import { GmailMark } from "./GmailMark";
import { GoogleSheetsMark } from "./GoogleSheetsMark";
import { RazorpayMark } from "./RazorpayMark";
import { N8nMark } from "./N8nMark";

export {
  WhatsAppMark,
  GoogleCalendarMark,
  GoogleMeetMark,
  GmailMark,
  GoogleSheetsMark,
  RazorpayMark,
  N8nMark,
};
export type { AppMarkSvgProps };

const APP_MARK_MAP: Record<
  HeroAppId,
  React.ComponentType<AppMarkSvgProps>
> = {
  whatsapp: WhatsAppMark,
  "google-calendar": GoogleCalendarMark,
  "google-meet": GoogleMeetMark,
  gmail: GmailMark,
  "google-sheets": GoogleSheetsMark,
  razorpay: RazorpayMark,
  n8n: N8nMark,
};

export interface AppMarkProps extends AppMarkSvgProps {
  app: HeroAppId;
}

export function AppMark({ app, ...props }: AppMarkProps) {
  const Component = APP_MARK_MAP[app];
  return <Component {...props} />;
}
