import { WorkInProgress } from "ikoncomponents";

export default function Notifications() {
    return (
        <div className='py-4 space-y-4 w-full h-full'>
            <WorkInProgress />
        </div>
    )
}

// "use client";

// import React, { useEffect, useRef, useState } from "react";
// import { Button } from "@/shadcn/ui/button";

// const basePath = "/developer/devtool";

// interface UINotification {
//   id: string | null;
//   rowId: string;
//   message: string;
//   read: boolean;
// }

// export default function NotificationPage() {
//   const [notifications, setNotifications] = useState<UINotification[]>([]);
//   const [loading, setLoading] = useState(true);

//   const containerRef = useRef<HTMLDivElement | null>(null);
//   const rowRefs = useRef<Record<string, HTMLTableRowElement | null>>({});

//   const buildDummy = (count = 80): UINotification[] =>
//     Array.from({ length: count }).map((_, i) => ({
//       id: null,
//       rowId: `dummy-${i}`,
//       message:
//         i % 3 === 0
//           ? "Welcome to the app!"
//           : i % 3 === 1
//           ? "Your profile is 70% complete"
//           : "New system update available",
//       read: false,
//     }));

//   const fetchNotifications = async () => {
//     try {
//       const res = await fetch(`${basePath}/api/notifications`, { cache: "no-store" });
//       const data = await res.json();

//       let mapped: UINotification[] = (data || []).map((item: any, i: number) => ({
//         id: item?.id != null ? String(item.id) : null,
//         rowId: `${item?.id ?? "local"}-${i}`,
//         message: item?.message || item?.title || "No message",
//         read: Boolean(item?.readStatus),
//       }));

//       if (mapped.length === 0) mapped = buildDummy();
//       setNotifications(mapped);
//     } catch {
//       setNotifications(buildDummy());
//     } finally {
//       setLoading(false);
//     }
//   };

//   const markRowsRead = async (rowIds: string[]) => {
//     if (!rowIds.length) return;

//     setNotifications((prev) =>
//       prev.map((n) => (rowIds.includes(n.rowId) ? { ...n, read: true } : n))
//     );

//     const serverIds = Array.from(
//       new Set(
//         notifications
//           .filter((n) => rowIds.includes(n.rowId) && n.id != null)
//           .map((n) => n.id!)
//       )
//     );

//     if (!serverIds.length) return;

//     try {
//       await fetch(`${basePath}/api/notifications/read-status`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ ids: serverIds, read: true }),
//       });
//     } catch {}
//   };

//   const markAllAsRead = () => {
//     markRowsRead(notifications.filter((n) => !n.read).map((n) => n.rowId));
//   };

//   useEffect(() => {
//     fetchNotifications();
//   }, []);

//   useEffect(() => {
//     if (loading || notifications.length === 0) return;

//     const rootEl = containerRef.current;
//     if (!rootEl) return;

//     const observer = new IntersectionObserver(
//       (entries) => {
//         const toMark: string[] = [];
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) {
//             const rowId = entry.target.getAttribute("data-rowid");
//             if (rowId) toMark.push(rowId);
//           }
//         });

//         if (toMark.length) markRowsRead(toMark);
//       },
//       {
//         root: rootEl,
//         threshold: 0.5,
//       }
//     );

//     notifications.forEach((n) => {
//       if (!n.read && rowRefs.current[n.rowId]) {
//         observer.observe(rowRefs.current[n.rowId]!);
//       }
//     });

//     return () => observer.disconnect();
//   }, [loading, notifications]);

//   const unreadCount = notifications.filter((n) => !n.read).length;

//   return (
//     <div className="flex flex-col h-screen p-6">
//       <div className="flex justify-between items-center mb-4">
//         <h2 className="text-xl font-semibold flex items-center gap-3">
//           Notifications
//           {unreadCount > 0 && (
//             <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-primary text-primary-foreground">
//               {unreadCount} unread
//             </span>
//           )}
//         </h2>

//         <Button onClick={markAllAsRead}>Mark All as Read</Button>
//       </div>

//       <div
//         ref={containerRef}
//         className="border border-border rounded-md flex-1 overflow-y-auto"
//       >
//         {loading ? (
//           <p className="text-muted-foreground text-sm p-4">Loading notifications...</p>
//         ) : (
//           <table className="w-full text-sm">
//             <thead className="sticky top-0 bg-card z-10 border-b border-border">
//               <tr>
//                 <th className="text-left py-2 px-4">Message</th>
//               </tr>
//             </thead>

//             <tbody>
//               {notifications.map((n) => (
//                 <tr
//                   key={n.rowId}
//                   data-rowid={n.rowId}
//                   ref={(el) => (rowRefs.current[n.rowId] = el)}
//                   className={`transition-colors duration-500 border-b border-border ${
//                     n.read
//                       ? "bg-background text-muted-foreground"
//                       : "bg-muted text-foreground"
//                   }`}
//                 >
//                   <td className="py-3 px-4">{n.message}</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         )}
//       </div>
//     </div>
//   );
// }

