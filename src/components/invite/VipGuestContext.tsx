// Needs React Context to pass personalized ?g= VIP guest limits to nested RSVP forms across all 17 suites
"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { VipGuestContextData } from "@/types/upsell.types";

const VipGuestContext = createContext<VipGuestContextData | null>(null);

interface VipGuestProviderProps {
  value: VipGuestContextData | null | undefined;
  children: ReactNode;
}

export default function VipGuestProvider({ value, children }: VipGuestProviderProps) {
  return <VipGuestContext.Provider value={value ?? null}>{children}</VipGuestContext.Provider>;
}

export function useVipGuest(): VipGuestContextData | null {
  return useContext(VipGuestContext);
}
