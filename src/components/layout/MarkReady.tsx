"use client";

import { useEffect } from "react";
import { scrollState } from "@/lib/scroll-state";

/** Inner pages have no preloader: release every "after intro" animation straight away. */
export function MarkReady() {
  useEffect(() => {
    if (scrollState.ready) return;
    scrollState.ready = true;
    document.documentElement.dataset.ready = "1";
    window.dispatchEvent(new Event("sq:ready"));
  }, []);
  return null;
}
