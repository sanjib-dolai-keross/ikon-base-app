export const dynamic = "force-dynamic";
export const runtime = "nodejs";

import React from "react";
import AppCards from "@/app/(protected)/app-store/(apps-type)/components/app-cards";
import AllAppData from "@/app/(protected)/app-store/(apps-type)/components/data/all-app-data";
import { RenderAppBreadcrumb } from "ikoncomponents";


async function page() {
  const allApps = await AllAppData();
  //console.log("inside AllAppData");

  return (
    <>
      <RenderAppBreadcrumb
        breadcrumb={{
          level: 2,
          title: "All Apps",
          href: "/app-store/all-apps",
        }}
      />
      {/* <AppFilter filterType={['SOFTWARE_STATUS','SOFTWARE_ACCESSIBILITY']} softwareData={allApps}/> */}
      {/* <RenderAppData appsData={allApps} />
            <RenderFilterData filtersDataType={['SOFTWARE_STATUS','SOFTWARE_ACCESSIBILITY']} /> */}
            
      <AppCards items={allApps} />
    </>
  );
}

export default page;
