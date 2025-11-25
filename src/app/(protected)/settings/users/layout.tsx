import { RenderAppBreadcrumb } from "ikoncomponents"

export default function UsersLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <RenderAppBreadcrumb
                breadcrumb={{ level: 2, title: "Users", href: "/settings/users" }}
            />
            {children}
        </>
    )
}
