"use client";

import { useEffect } from "react";

// Starts the interactive demo shortly before it scrolls into view. Its script
// (about 48 KB) is a separate chunk, so it never delays the first load of the page.
export default function LiveDemoLoader() {
  useEffect(() => {
    const section = document.getElementById("live-demo");
    if (!section) return;
    let loaded = false;
    const load = () => {
      if (loaded) return;
      loaded = true;
      import("./live-demo-script").then((m) => m.initLiveDemo());
    };
    if (!("IntersectionObserver" in window)) {
      load();
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          observer.disconnect();
          load();
        }
      },
      { rootMargin: "800px 0px" }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);
  return null;
}
