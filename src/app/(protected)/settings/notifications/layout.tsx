import { RenderAppBreadcrumb } from "ikoncomponents"

export default function NotificationsLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <RenderAppBreadcrumb
                breadcrumb={{ level: 2, title: "Notifications", href: "/settings/notifications" }}
            />
            {children}
        </>
    )
}
