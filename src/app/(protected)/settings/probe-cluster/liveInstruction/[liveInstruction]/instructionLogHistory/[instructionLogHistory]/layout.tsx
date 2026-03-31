
import BreadcrumbComp from '@/app/(protected)/probe/components/Breadcrump';
import React from 'react'

export default function Layout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <>
            <BreadcrumbComp  level={3}  title={"Instruction Log History"}  page={"instructionLogHistory"} keyPrams={"name"} />
                       
            
            {children}
        </>
    )
}
