import { RenderAppBreadcrumb } from 'ikoncomponents'
import React from 'react'

export default function AppearanceLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <RenderAppBreadcrumb
                breadcrumb={{ level: 2, title: "Appearance", href: "/settings/appearance" }}
            />
            {children}
        </>
    )
}
