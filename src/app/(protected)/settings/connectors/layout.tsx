import { RenderAppBreadcrumb } from "ikoncomponents";
import { ReactNode } from "react";
import TanstackProvider from "./components/TanstackProvider";

export default function ConnectorLayout({
  children,
}: {
  readonly children: ReactNode;
}) {
  return (
    <>
      <RenderAppBreadcrumb
        breadcrumb={{
          level: 2,
          title: "Connectors",
          href: "/settings/connectors",
        }}
      />
      <TanstackProvider>{children}</TanstackProvider>
    </>
  );
}
