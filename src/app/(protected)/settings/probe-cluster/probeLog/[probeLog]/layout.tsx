
import React from 'react'
import BreadcrumbComp from '../../components/Breadcrump';

export default function Layout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    
    return (
        <>
            <BreadcrumbComp  level={2} title={"Probe Log"} page={"probeLog"} keyPrams={"name"}  />
            {children}
        </>
    )
}
