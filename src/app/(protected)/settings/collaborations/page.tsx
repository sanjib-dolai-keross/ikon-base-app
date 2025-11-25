import { redirect } from 'next/navigation'

export default function Collaborations() {
    return (
        redirect('/settings/collaborations/user-invitations')
    )
}
