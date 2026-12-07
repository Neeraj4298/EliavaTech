"use client";

import * as React from "react";
import { NotFoundOnline, type ProblemPhase } from "./NotFoundOnline";
import { ManualOrders } from "./ManualOrders";
import { LostLeads } from "./LostLeads";
import { RepeatedQueries } from "./RepeatedQueries";
import { ScatteredOperations } from "./ScatteredOperations";

export type { ProblemPhase };
export {
  NotFoundOnline,
  ManualOrders,
  LostLeads,
  RepeatedQueries,
  ScatteredOperations,
};

export function ProblemIllustration({
  id,
  phase,
}: {
  id: string;
  phase: ProblemPhase;
}) {
  switch (id) {
    case "not-found-online":
      return <NotFoundOnline phase={phase} />;
    case "manual-orders":
      return <ManualOrders phase={phase} />;
    case "lost-leads":
      return <LostLeads phase={phase} />;
    case "repeated-questions":
      return <RepeatedQueries phase={phase} />;
    case "inefficient-processes":
    default:
      return <ScatteredOperations phase={phase} />;
  }
}

