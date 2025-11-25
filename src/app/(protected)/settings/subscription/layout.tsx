import { RenderAppBreadcrumb } from "ikoncomponents"

export default function SubscriptionLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <RenderAppBreadcrumb
                breadcrumb={{ level: 2, title: "Subscription", href: "/settings/subscription" }}
            />
            {children}
        </>
    )
}
