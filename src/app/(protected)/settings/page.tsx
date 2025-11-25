import { redirect } from 'next/navigation'

export default function SettingsLayout() {
    return (
        redirect('/settings/profile')
    )
}
