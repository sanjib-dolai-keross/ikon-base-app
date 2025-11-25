import { redirect } from 'next/navigation'
import React from 'react'

export default function Account() {
    return (
        redirect('/settings/account/details')
    )
}
