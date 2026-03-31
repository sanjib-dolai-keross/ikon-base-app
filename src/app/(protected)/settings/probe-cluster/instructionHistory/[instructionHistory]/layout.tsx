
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
            {/* <BreadcrumbComp  level={2}  title={"Instruction History"}  page={"instructionHistory"} keyPrams='name'  /> */}
            <RenderAppBreadcrumb  breadcrumb={{ level: 3, title: `Instruction History`, href: "" }} />

            {children}
        </>
    )
}
