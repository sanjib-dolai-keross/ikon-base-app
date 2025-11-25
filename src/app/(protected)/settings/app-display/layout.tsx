import { RenderAppBreadcrumb } from 'ikoncomponents'
import React from 'react'

export default function AppDisplayLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <RenderAppBreadcrumb
                breadcrumb={{ level: 2, title: "App Display", href: "/settings/app-display" }}
            />
            {children}
        </>
    )
}
