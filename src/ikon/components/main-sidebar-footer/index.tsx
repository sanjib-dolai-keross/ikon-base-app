// File: SidebarDialogButtons.tsx
"use client";

import { useDialog } from "@/ikon/components/alert-dialog/dialog-context";
import { SidebarMenuItem, SidebarMenuButton } from "@/shadcn/ui/sidebar";
import { Clock, Heart } from "lucide-react";
import TopMenuUser from "../top-menu-user";

export default function SidebarDialogButtons() {
  const { openDialog } = useDialog();

  const workInProgress = () => {
    openDialog({
      title: "Work In Progress",
      description: "We are currently working in this section.",
      confirmText: "Ok",
    });
  };

  return (
    <>
      <SidebarMenuItem key={"Last visited"}>
        <SidebarMenuButton
          tooltip={{ children: "Last Visited", hidden: false }}
          onClick={workInProgress}
          className="px-2.5 md:px-2"
        >
          <Clock />
        </SidebarMenuButton>
      </SidebarMenuItem>
      <SidebarMenuItem key={"Favorites"}>
        <SidebarMenuButton
          tooltip={{ children: "Favourites", hidden: false }}
          className="px-2.5 md:px-2"
        >
          <Heart />
        </SidebarMenuButton>
      </SidebarMenuItem>
    </>
  );
}
