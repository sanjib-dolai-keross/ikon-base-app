'use client'

import { RenderAppBreadcrumb } from 'ikoncomponents'
import { RenderSidebarNav } from 'ikoncomponents/dist/ikoncomponents/main-layout/nav-main'
import React from 'react'

export default function HomeLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <RenderSidebarNav items={[]} />
            <RenderAppBreadcrumb
                breadcrumb={{ level: 1, title: "App Store", href: "/app-store" }}
            />
            <div className="p-3"> 
            {children}
            </div>
        </>
    )
}
