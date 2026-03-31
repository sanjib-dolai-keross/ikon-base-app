import { RenderAppBreadcrumb } from 'ikoncomponents';
import React from 'react'

export default async function Layout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <>
            { <RenderAppBreadcrumb breadcrumb={{ level: 2, title: "Probe-Cluster", href: "/settings/probe-cluster" }} /> }
            {children}
        </>
    )
}
