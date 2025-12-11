'use client'

import { RenderAppBreadcrumb } from 'ikoncomponents'
import { RenderSidebarNav } from 'ikoncomponents/dist/ikoncomponents/main-layout/nav-main';
import { User, UserRoundCog, Handshake, Palette, BellRing, MonitorCog, MessageCircleMore, Cog, MessageSquareDiff, Users, ClipboardPenLine } from 'lucide-react';
import React from 'react'

export default function SettingsLayout({ children }: { children: React.ReactNode }) {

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
        }


    ];

    return (
        <>
            <RenderSidebarNav items={navItems} />
            <RenderAppBreadcrumb
                breadcrumb={{ level: 1, title: "Settings", href: "/settings" }}
            />
  <div className="p-3"> 
            {children}
            </div>        </>
    )
}
