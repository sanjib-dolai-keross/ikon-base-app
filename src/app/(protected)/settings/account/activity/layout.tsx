import { RenderAppBreadcrumb } from 'ikoncomponents'
import React from 'react'

export default function AccountActivityLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <RenderAppBreadcrumb
                breadcrumb={{ level: 3, title: "Activity", href: "/settings/account/activity" }}
            />
            {children}
        </>
    )
}
