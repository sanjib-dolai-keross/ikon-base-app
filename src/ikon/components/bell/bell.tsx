"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent } from "ikoncomponents";
import { Bell } from "lucide-react";

const basePath = "/developer/devtool";

interface Notification {
  id: string | null;
  rowId: string;
  message: string;
  read: boolean;
}

// Dummy fallback if backend returns no data
const buildDummy = (count = 20): Notification[] =>
  Array.from({ length: count }).map((_, i) => ({
    id: null,
    rowId: `dummy-${i}`,
    message:
      i % 3 === 0
        ? "Welcome to Ikon"
        : i % 3 === 1
          ? "Your profile is 70% complete"
          : "System maintenance scheduled tonight",
    read: false,
  }));

export default function BellMenu() {
  const [open, setOpen] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);

  const scrollRef = useRef<HTMLDivElement | null>(null);
  const rowRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const observerRef = useRef<IntersectionObserver | null>(null);

  // Fetch notification data
  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(`${basePath}/api/notifications`, { cache: "no-store" });
        const data = await res.json();

        let mapped = data.map((item: any, i: number) => ({
          id: item?.id ?? null,
          rowId: `${item?.id ?? "local"}-${i}`,
          message: item?.message || item?.title || "No message",
          read: Boolean(item?.readStatus),
        }));

        if (!mapped.length) mapped = buildDummy();

        setNotifications(mapped);
      } catch {
        setNotifications(buildDummy());
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  // Mark specific rows as read (UI only + backend sync if available)
  const markRowsRead = useCallback((rowIds: string[]) => {
    if (!rowIds.length) return;

    setNotifications((prev) =>
      prev.map((n) => (rowIds.includes(n.rowId) ? { ...n, read: true } : n))
    );

    // send only backend ids
    const backendIds = notifications
      .filter((n) => rowIds.includes(n.rowId) && n.id !== null)
      .map((n) => n.id!) ?? [];

    if (backendIds.length) {
      fetch(`${basePath}/api/notifications/read-status`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ids: backendIds, read: true }),
      }).catch(() => { });
    }
  }, [notifications]);

  // Mark items visible *right now* when dropdown opens or scrolls
  const markVisibleNow = useCallback(() => {
    const container = scrollRef.current;
    if (!container) return;

    const crect = container.getBoundingClientRect();
    const toMark: string[] = [];

    notifications.forEach((n) => {
      if (n.read) return;
      const el = rowRefs.current[n.rowId];
      if (!el) return;

      const r = el.getBoundingClientRect();
      const visible = Math.min(r.bottom, crect.bottom) - Math.max(r.top, crect.top);

      if (visible > r.height * 0.5) toMark.push(n.rowId);
    });

    if (toMark.length) markRowsRead(toMark);
  }, [notifications, markRowsRead]);

  // Setup Intersection Observer when dropdown opens
  useEffect(() => {
    if (!open || loading) return;

    const container = scrollRef.current;
    if (!container) return;

    if (observerRef.current) observerRef.current.disconnect();

    const io = new IntersectionObserver(
      (entries) => {
        const toMark: string[] = [];
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("data-rowid");
            if (id) toMark.push(id);
          }
        });
        markRowsRead(toMark);
      },
      { root: container, threshold: 0.5 }
    );

    notifications.forEach((n) => {
      if (!n.read && rowRefs.current[n.rowId]) io.observe(rowRefs.current[n.rowId]!);
    });

    observerRef.current = io;

    // Mark initial visible ones instantly
    setTimeout(markVisibleNow, 80);
  }, [open, notifications, loading, markVisibleNow, markRowsRead]);

  // Mark ALL as read
  const markAllAsRead = () => {
    const unreadIds = notifications.filter((n) => !n.read).map((n) => n.rowId);
    markRowsRead(unreadIds);
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger asChild>
        <div className="relative cursor-pointer">
          {/* Bell Icon Button */}
          <div className="flex items-center justify-center p-2 rounded-full border border-border bg-background hover:bg-muted transition">
            <Bell className="w-5 h-5" />
          </div>

          {/* Badge */}
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 px-1.5 py-0.5 text-[10px] rounded-full bg-destructive text-destructive-foreground font-medium">
              {unreadCount}
            </span>
          )}
        </div>
      </DropdownMenuTrigger>

      <DropdownMenuContent className="w-80 p-0 rounded-lg border border-border bg-background">

        {/* Header Row */}
        <div className="flex items-center justify-between px-3 py-2 border-b border-border">
          <span className="text-sm font-medium">Notifications</span>

          {unreadCount > 0 && (
            <button
              onClick={(e) => { e.preventDefault(); markAllAsRead(); }}
              className="text-xs text-primary hover:underline"
            >
              Mark all as read
            </button>
          )}
        </div>

        {/* Scrollable Notification List */}
        {loading ? (
          <div className="p-2 text-center text-sm text-muted-foreground">Loading…</div>
        ) : (
          <div
            ref={scrollRef}
            className="max-h-80 overflow-y-auto space-y-1 p-2 pr-1"
            onScroll={markVisibleNow}
          >
            {notifications.map((n) => (
              <div
                key={n.rowId}
                data-rowid={n.rowId}
                ref={(el) => (rowRefs.current[n.rowId] = el)}
                className={`p-2 rounded-md transition-colors ${n.read
                    ? "bg-background text-muted-foreground"
                    : "bg-muted text-foreground"
                  }`}
              >
                {n.message}
              </div>
            ))}
          </div>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
