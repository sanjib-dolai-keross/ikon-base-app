import { RenderAppBreadcrumb } from 'ikoncomponents'
import React from 'react'

export default function AppRequestLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <RenderAppBreadcrumb
                breadcrumb={{ level: 2, title: "App Request", href: "/settings/app-request" }}
            />
            {children}
        </>
    )
}
