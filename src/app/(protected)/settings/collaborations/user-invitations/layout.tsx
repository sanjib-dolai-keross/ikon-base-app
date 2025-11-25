import { RenderAppBreadcrumb } from 'ikoncomponents'
import React from 'react'

export default function UserInvitationsLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <RenderAppBreadcrumb
                breadcrumb={{ level: 3, title: "User Invitations", href: "/settings/collaborations/user-invitations" }}
            />
            {children}
        </>
    )
}
