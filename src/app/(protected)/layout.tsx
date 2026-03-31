'use client'

import { ProviderWrapper } from 'ikoncomponents'
import React from 'react'

export default function IkonLayout({ children }: { children: React.ReactNode }) {
    return (
        <ProviderWrapper baseUrl={process.env.IKON_API_BASE_URL}  platformUrl={""}>
            {children}
        </ProviderWrapper>
    
    )
}

