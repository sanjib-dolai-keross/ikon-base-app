import { getActiveAccountId } from "@/ikon/utils/actions/account";
import { getAllSubscribedSoftwaresForClient } from "@/ikon/utils/api/softwareSubscriptionService";
import { WorkInProgress } from "ikoncomponents";
import { getUserDetailsMap } from "./components/getUserDetailsMap";
import UsersTable from "./components/usersTable";

async function SubscribedSoftwareNameMaps() {
    const accountId = await getActiveAccountId();

    const softwareMap = (await getAllSubscribedSoftwaresForClient(accountId)).text;
    console.log("Here I am with softwares ----------------------");
    console.log(softwareMap);
    // return getAllSubscribedSoftwaresForClient({ accountId }) || []; // Ensure it's always an array
    return softwareMap;
}

export default async function UsersSettings() {

    // const userDetailsMap = await getUserDetailsMap();
    const userDetailsMap = await getUserDetailsMap();

    const allSubscribedAppsId: string[] = [];
    const appIdWiseAppDetails: Record<string, any> = {}; // Explicitly define type

    // const baseSoftwareId = await getBaseSoftwareId();
    const subscribedApps = await SubscribedSoftwareNameMaps();

    if (!Array.isArray(subscribedApps)) {
        console.error("subscribedApps is not an array:", subscribedApps);
        return <div>Error loading app Subscribed App Data</div>;
    }

    subscribedApps
        // .filter((e) => e?.softwareId && e.softwareId !== baseSoftwareId) // Ensure softwareId exists
        .map((e) => {
            allSubscribedAppsId.push(e.softwareId);
            e.displayName = e.displayName || e.softwareName;
            e.displayVersion = e.displayVersion || e.softwareVersion;
            appIdWiseAppDetails[e.softwareId] = e;
        });

    const allActiveRoles: any[] = [];

    if (allSubscribedAppsId.length > 0) {
        // try {
        //   const allRoles = await getAllRoleForSoftwaresV2({
        //     softwareIds: allSubscribedAppsId,
        //   });
        //   if (Array.isArray(allRoles)) {
        //     allActiveRoles = allRoles
        //       .filter(
        //         (role) =>
        //           role?.ACTIVE === true && appIdWiseAppDetails[role.softwareId]
        //       )
        //       .map((role) => ({
        //         ...role,
        //         displayName: appIdWiseAppDetails[role.softwareId].displayName,
        //       }));
        //   }
        // } catch (error) {
        //   console.error("Error fetching roles:", error);
        // }
    }


    return (
  <div className="w-full h-[calc(100vh-120px)] flex flex-col overflow-hidden">
            <h1>Add or edit users and assign them in your app</h1>
            <div className="grow overflow-hidden">
                <UsersTable
                    usersDetails={userDetailsMap}
                    membershipDetails={allActiveRoles}
                />
            </div>
        </div>
    )
}
