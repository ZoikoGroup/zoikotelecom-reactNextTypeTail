"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const CLOSE_DELAY_MS = 120;
/**
 * Hover intent: a menu only opens when the pointer rests on its item. Without
 * this, moving the pointer up to the top bar (e.g. to "My Account") crossed
 * "Support" / "Company" and popped their menus open.
 */
const OPEN_DELAY_MS = 150;

export function useMegaMenu() {
  const [openId, setOpenId] = useState<string | null>(null);
  const openIdRef = useRef<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const openTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const setOpen = useCallback((id: string | null) => {
    openIdRef.current = id;
    setOpenId(id);
  }, []);

  const cancelClose = useCallback(() => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  }, []);

  const cancelOpen = useCallback(() => {
    if (openTimer.current) {
      clearTimeout(openTimer.current);
      openTimer.current = null;
    }
  }, []);

  /** Open immediately (keyboard focus). */
  const open = useCallback(
    (id: string) => {
      cancelClose();
      cancelOpen();
      setOpen(id);
    },
    [cancelClose, cancelOpen, setOpen],
  );

  /** Open on hover: instant when switching between menus, delayed otherwise. */
  const hoverOpen = useCallback(
    (id: string) => {
      cancelClose();
      cancelOpen();
      if (openIdRef.current) {
        setOpen(id);
        return;
      }
      openTimer.current = setTimeout(() => setOpen(id), OPEN_DELAY_MS);
    },
    [cancelClose, cancelOpen, setOpen],
  );

  const scheduleClose = useCallback(() => {
    cancelClose();
    cancelOpen();
    closeTimer.current = setTimeout(() => setOpen(null), CLOSE_DELAY_MS);
  }, [cancelClose, cancelOpen, setOpen]);

  const closeNow = useCallback(() => {
    cancelClose();
    cancelOpen();
    setOpen(null);
  }, [cancelClose, cancelOpen, setOpen]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeNow();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      cancelClose();
      cancelOpen();
    };
  }, [cancelClose, cancelOpen, closeNow]);

  return { openId, open, hoverOpen, cancelOpen, scheduleClose, cancelClose, closeNow };
}
