
import React from 'react'
import BreadcrumbComp from '../../components/Breadcrump';
import { RenderAppBreadcrumb } from 'ikoncomponents';

export default function Layout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <>
                   <RenderAppBreadcrumb  breadcrumb={{ level: 2, title: `logHistory`, href: "" }} />
       
            {children}
        </>
    )
}
