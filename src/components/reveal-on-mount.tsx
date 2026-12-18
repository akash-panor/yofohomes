"use client";

import { useReveal } from "@/lib/hooks";

// Render inside a Suspense boundary, after the `.rv` content: the scan runs only once the
// streamed content has mounted (and hydrated), so it sees new nodes and never mutates unhydrated HTML.
export function RevealOnMount() {
  useReveal([]);
  return null;
}
