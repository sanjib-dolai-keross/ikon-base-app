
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
            {/* <BreadcrumbComp  level={2}  title={"Live Instruction"}  page={"liveInstruction"} keyPrams={"name"}  /> */}
            { <RenderAppBreadcrumb  breadcrumb={{ level: 2, title: `Live Instruction`, href: "", }} /> }
            
            {children}
        </>
    )
}
