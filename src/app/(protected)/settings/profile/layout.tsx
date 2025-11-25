import { RenderAppBreadcrumb } from 'ikoncomponents'
import React from 'react'

export default function ProfileLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <RenderAppBreadcrumb
                breadcrumb={{ level: 2, title: "Profile", href: "/settings/profile" }}
            />
            {children}
        </>
    )
}
