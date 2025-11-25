import { RenderAppBreadcrumb } from 'ikoncomponents'
import React from 'react'

export default function AccountDeletionRequestLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <RenderAppBreadcrumb
                breadcrumb={{ level: 3, title: "Deletion Request", href: "/settings/account/deletion-requests" }}
            />
            {children}
        </>
    )
}
