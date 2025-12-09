"use client";

import { RenderAppBreadcrumb } from "ikoncomponents";
import { useSearchParams } from "next/navigation";
import React from "react";

function AppStoreBreadcrumb({ softwareId }: { softwareId: string }) {
  const searchParams = useSearchParams();
  const softwareName = searchParams.get("name")?.replace(/-/g, " ");
  return (
    <RenderAppBreadcrumb
      breadcrumb={{
        level: 2,
        title: softwareName || softwareId,
        href: "/app-store/" + softwareId + "?name=" + softwareName,
      }}
    />
  );
}

export default AppStoreBreadcrumb;
