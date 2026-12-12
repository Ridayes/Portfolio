"use client";

import { createContext, useContext, type ReactNode } from "react";

import { layouts, type LayoutName } from "@/content/site";

const LayoutContext = createContext<LayoutName>("main");

/** Picks which folders this page shows: the full portfolio ("main") or the YouTube pitch. */
export function DesktopLayoutProvider({ name, children }: { name: LayoutName; children: ReactNode }) {
  return <LayoutContext value={name}>{children}</LayoutContext>;
}

export const useDesktopLayout = () => layouts[useContext(LayoutContext)];
