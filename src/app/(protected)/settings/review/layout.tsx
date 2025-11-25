import { RenderAppBreadcrumb } from "ikoncomponents"

export default function ReviewLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <RenderAppBreadcrumb
                breadcrumb={{ level: 2, title: "Review", href: "/settings/review" }}
            />
            {children}
        </>
    )
}
