import { RenderAppBreadcrumb } from 'ikoncomponents'
import React from 'react'

export default function AppSettingsLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <RenderAppBreadcrumb
                breadcrumb={{ level: 2, title: "App Request", href: "/settings/app-settings" }}
            />
            {children}
        </>
    )
}
