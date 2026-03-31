"use client";

import { getUserRoles } from "@/ikon/utils/actions/users";
import { decodeAccessToken, RenderAppBreadcrumb } from "ikoncomponents";
import { RenderSidebarNav } from "ikoncomponents/dist/ikoncomponents/main-layout/nav-main";
import {
  User,
  UserRoundCog,
  Handshake,
  Palette,
  BellRing,
  MonitorCog,
  MessageCircleMore,
  Cog,
  MessageSquareDiff,
  Users,
  ClipboardPenLine,
  GlobeLock,
  Tag,
} from "lucide-react";
import React, { use } from "react";

export default function SettingsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const navItems = [
    {
      title: "Profile",
      url: "/settings/profile",
      icon: User,
      default: true,
    },
    {
      title: "Account",
      url: "/settings/account",
      icon: UserRoundCog,
      isActive: true,
      items: [
        {
          title: "Details",
          url: "/settings/account/details",
        },
        {
          title: "Activity",
          url: "/settings/account/activity",
        },
        {
          title: "Deletion Request",
          url: "/settings/account/deletion-request",
        },
      ],
    },
    {
      title: "Collaborations",
      url: "/settings/collaborations",
      icon: Handshake,
      isActive: true,
      items: [
        {
          title: "User Invitations",
          url: "/settings/collaborations/user-invitations",
        },
        {
          title: "Share Apps",
          url: "/settings/collaborations/share-apps",
        },
      ],
    },
    {
      title: "Appearance",
      url: "/settings/appearance",
      icon: Palette,
      default: true,
    },
    {
      title: "Notifications",
      url: "/settings/notifications",
      icon: BellRing,
      default: true,
    },
    {
      title: "App Display",
      url: "/settings/app-display",
      icon: MonitorCog,
      default: true,
    },
    {
      title: "App Settings",
      url: "/settings/app-settings",
      icon: Cog,
      default: true,
    },
    {
      title: "App Request",
      url: "/settings/app-request",
      icon: MessageSquareDiff,
      default: true,
    },
    {
      title: "Users",
      url: "/settings/users",
      icon: Users,
      default: true,
    },
    {
      title: "Subscription",
      url: "/settings/subscription",
      icon: ClipboardPenLine,
      default: true,
    },
    {
      title: "Review",
      url: "/settings/review",
      icon: MessageCircleMore,
      default: true,
    },
    {
      title: "Probe",
      url: "/settings/probe-cluster",
      icon: GlobeLock,
      default: true,
    },
    {
      title: "Credentials",
      url: "/settings/credentials",
      icon: Tag,
      default: true,
    },
    {
      title: "Connectors",
      url: "/settings/connectors",
      icon: Tag,
      default: true,
    },
  ];
  const [roles, setRoles] = React.useState<string[]>([]);

  React.useEffect(() => {
    decodeAccessToken(process.env.IKON_API_BASE_URL || "").then((res: any) => {
      setRoles(res.platformAccess?.roles || []);
    });
  }, []);

  const isClientAdmin = roles.includes("CLIENTADMIN");

  const nonClientAdminAllowed = [
    "Profile",
    "Account",
    "Collaborations",
    "Appearance",
    "Notifications",
    "App Display",
    "Review",
  ];

  const filteredNavItems = isClientAdmin
    ? navItems
    : navItems.filter((item) => nonClientAdminAllowed.includes(item.title));

  return (
    <>
      <RenderSidebarNav items={filteredNavItems} />
      <RenderAppBreadcrumb
        breadcrumb={{ level: 1, title: "Settings", href: "/settings" }}
      />
      <div className="p-3">{children}</div>{" "}
    </>
  );
}
