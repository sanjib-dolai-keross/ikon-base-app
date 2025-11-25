import { RenderAppBreadcrumb } from 'ikoncomponents'
import React from 'react'

export default function AccountLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <RenderAppBreadcrumb
                breadcrumb={{ level: 2, title: "Account", href: "/settings/account" }}
            />
            {children}
        </>
    )
}
