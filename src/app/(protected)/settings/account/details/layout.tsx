import { RenderAppBreadcrumb } from 'ikoncomponents'
import React from 'react'

export default function AccountDetailsLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <RenderAppBreadcrumb
                breadcrumb={{ level: 3, title: "Details", href: "/settings/account/details" }}
            />
            {children}
        </>
    )
}
