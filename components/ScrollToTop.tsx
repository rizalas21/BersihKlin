"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

const toTop = () => window.scrollTo({ top: 0, left: 0, behavior: "instant" });

export default function ScrollToTop() {
  const pathname = usePathname();
  const previousPath = useRef(pathname);
  const isHistoryNavigation = useRef(false);

  useEffect(() => {
    // Tombol Back/Forward: biarkan browser mengembalikan posisi sebelumnya.
    const handlePopState = () => {
      isHistoryNavigation.current = true;
    };

    // Klik tautan ke halaman yang sedang dibuka (pathname tidak berubah).
    const handleClick = (event: MouseEvent) => {
      isHistoryNavigation.current = false;
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = (event.target as Element).closest("a[href]");
      if (!(anchor instanceof HTMLAnchorElement) || anchor.target === "_blank") return;
      const url = new URL(anchor.href);
      if (url.origin === window.location.origin && url.pathname === window.location.pathname && !url.hash) {
        window.setTimeout(toTop, 100);
      }
    };

    window.addEventListener("popstate", handlePopState);
    document.addEventListener("click", handleClick, true);
    return () => {
      window.removeEventListener("popstate", handlePopState);
      document.removeEventListener("click", handleClick, true);
    };
  }, []);

  useEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;
    if (!isHistoryNavigation.current && !window.location.hash) toTop();
    isHistoryNavigation.current = false;
  }, [pathname]);

  return null;
}
