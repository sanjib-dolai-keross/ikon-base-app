import { RenderAppBreadcrumb } from 'ikoncomponents'
import React from 'react'

export default function ShareAppsLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <RenderAppBreadcrumb
                breadcrumb={{ level: 3, title: "Share Apps", href: "/settings/collaborations/share-apps" }}
            />
            {children}
        </>
    )
}
