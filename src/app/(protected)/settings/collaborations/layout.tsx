import { RenderAppBreadcrumb } from 'ikoncomponents'
import React from 'react'

export default function CollaborationsLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <RenderAppBreadcrumb
                breadcrumb={{ level: 2, title: "Collaborations", href: "/settings/collaborations" }}
            />
            {children}
        </>
    )
}
