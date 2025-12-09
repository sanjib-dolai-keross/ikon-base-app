export const dynamic = "force-dynamic";
export const runtime = "nodejs";

import React from 'react'
import AppCards from '@/app/(protected)/app-store/(apps-type)/components/app-cards'
import MyAppData from '@/app/(protected)/app-store/(apps-type)/components/data/my-app-data';
import { AppFilter } from '@/app/(protected)/app-store/(apps-type)/components/app-filter';
import { RenderAppData } from '@/app/(protected)/app-store/(apps-type)/components/render-app-data';
import { RenderFilterData } from '@/app/(protected)/app-store/(apps-type)/components/render-filter-data';
import { RenderAppBreadcrumb } from 'ikoncomponents';



async function page() {
    // const accountId = await getActiveAccountId();
    // const myApps = await getMySoftwares({ accountId })
    const myApps = await MyAppData();
    return (
        <>
            <RenderAppBreadcrumb breadcrumb={{ level: 2, title: "My Apps", href: "/app-store/my-apps" }} />
            {/* <RenderAppData appsData={myApps} /> */}
            {/* <RenderFilterData filtersDataType={['SOFTWARE_STATUS','SOFTWARE_ACCESSIBILITY']} /> */}
            <AppCards items={myApps} />
        </>
    )
}

export default page