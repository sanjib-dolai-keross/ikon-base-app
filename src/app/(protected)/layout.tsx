'use client'

import { ProviderWrapper } from 'ikoncomponents'
import React from 'react'

export default function IkonLayout({ children }: { children: React.ReactNode }) {
    return (
        <ProviderWrapper baseUrl="https://ikoncloud-dev.keross.com/ikon-api">
            {children}
        </ProviderWrapper>

    )
}

