// import { WorkInProgress } from "ikoncomponents";

// export default function AppSettings() {
//     return (
//         <div className='py-4 space-y-4 w-full h-full'>
//             <WorkInProgress />
//         </div>
//     )
// }

// import { getActiveAccountId } from "@/ikon/utils/actions/account";
// import { getBaseSoftwareId } from "@/ikon/utils/actions/software";
// import { getAllRoleForSoftwaresV2 } from "@/ikon/utils/api/roleService";
// import { getAllSubscribedSoftwaresForClient } from "@/ikon/utils/api/softwareSubscriptionService";
// import {
//   getMyInstancesV2,
//   getParameterizedDataForTaskId,
// } from "@/ikon/utils/api/processRuntimeService";
// import { getUserIdWiseUserDetailsMap } from "@/ikon/utils/actions/users";
// import { getAllUsersForAccount } from "@/ikon/utils/api/userService";
// import AppSettingTable from "./components/appSettingTable";

// type UserDetails = {
//   userName: string;
//   userLogin: string;
//   userEmail: string;
//   userActive: boolean;
//   userId: string;
// };

// async function SubscribedSoftwareNameMaps() {
//   const accountId = await getActiveAccountId();
//   //   return getAllSubscribedSoftwaresForClient({ accountId }) || []; // Ensure it's always an array
//   console.log("ACCOUNT ID IN APP SETTINGS PAGE:", accountId);
//   const result = await getAllSubscribedSoftwaresForClient(
//     accountId ? accountId : "00000000-0000-0000-0000-000000000000"
//   );
//       console.log("result---------------------------------------", result);

//   if (result.status == "success") {
//     return result.text;
//   } else {
//     return ["No Subscribed Apps Found"];
//   }
//   //   return (
//   //     getAllSubscribedSoftwaresForClient(
//   //       "b8bbe5c9-ad0d-4874-b563-275a86e4b818"
//   //     ) || []
//   //   ); // Ensure it's always an array
// }

// async function getUserMapForCurrentAccount(
//   parameters = null
// ): Promise<{ [key: string]: UserDetails }> {
//   let usersDetailsMap = {};
//   try {
//     let platformUtilInstances = await getMyInstancesV2({
//       processName: "User Dashboard Platform Util - All",
//     });
//     let taskId = platformUtilInstances[0].taskId;
//     usersDetailsMap = await getParameterizedDataForTaskId<{
//       [key: string]: UserDetails;
//     }>({ taskId, parameters });
//   } catch (error) {
//     console.error(error);
//   }
//   return usersDetailsMap;
// }

// export default async function AppSettings() {
//   // const userDetails = await getUserIdWiseUserDetailsMap();
//   const accountId = await getActiveAccountId();
//   const userDetails = await getAllUsersForAccount(accountId);

//   const activeUserDetails = Object.entries(userDetails)
//     .map(([key, value]) => ({
//       id: key,
//       ...value,
//     }))
//     .filter((item) => item.userActive === true)
//     .sort((a, b) => a.userName.localeCompare(b.userName));
//   let userDetailsArray: UserDetails[] = Object.values(activeUserDetails).map(
//     ({ userLogin, userName, userEmail, userActive, userId }) => ({
//       userLogin,
//       userName,
//       userEmail,
//       userActive,
//       userId,
//     })
//   );

//   let allSubscribedAppsId: string[] = [];
//   let appIdWiseAppDetails: Record<string, any> = {}; // Explicitly define type

//   const baseSoftwareId = await getBaseSoftwareId();
//   const subscribedApps = await SubscribedSoftwareNameMaps();
//       console.log("subscribedApps---------------------------------------", subscribedApps);

//   if (!Array.isArray(subscribedApps)) {
//     console.error("subscribedApps is not an array:", subscribedApps);
//     return <div>Error loading app Subscribed App Data</div>;
//   }

//   subscribedApps
//     .filter((e) => e?.softwareId && e.softwareId !== baseSoftwareId) // Ensure softwareId exists
//     .map((e) => {
//       allSubscribedAppsId.push(e.softwareId);
//       e.displayAppName = e.displayAppName || e.softwareName;
//       e.displayVersion = e.displayVersion || e.softwareVersion;
//       appIdWiseAppDetails[e.softwareId] = e;
//     });
// console.log("allSubscribedAppsId---------------------------------------", allSubscribedAppsId);
//   let allActiveRoles: any[] = [];

//   if (allSubscribedAppsId.length > 0) {
//     try {
//       const allRoles = await getAllRoleForSoftwaresV2({
//         softwareIds: allSubscribedAppsId,
//       });
// console.log("allRoles---------------------------------------", allRoles);
//    if (Array.isArray(allRoles)) {
//   allActiveRoles = allRoles
//     .filter(
//       (role) =>
//         role?.active === true && appIdWiseAppDetails[role.softwareId]
//     )
//     .map((role) => ({
//       ROLE_ID: role.roleId,
//       ROLE_NAME: role.roleName,
//       SOFTWARE_ID: role.softwareId,
//       displayAppName:
//         appIdWiseAppDetails[role.softwareId]?.displayAppName,
//     }));
// }

//     } catch (error) {
//       console.error("Error fetching roles:", error);
//     }
//   }

//   // console.log("Active Roles:", allActiveRoles);

//   return (
//     <>
//       <div className="flex flex-col gap-3 overflow-hidden h-full">
//         <div>
//           <div className="text-xl font-semibold">App Settings</div>
//           <div>Manage your apps roles and groups.</div>
//         </div>
//         <div className="grow overflow-hidden">
//           <AppSettingTable
//             data={allActiveRoles}
//             allUserDetails={userDetailsArray}
//           />
//         </div>
//       </div>
//     </>
//   );
// }
import { getActiveAccountId } from "@/ikon/utils/actions/account";
import { getBaseSoftwareId } from "@/ikon/utils/actions/software";
import { getAllSubscribedSoftwaresForClient } from "@/ikon/utils/api/softwareSubscriptionService";
import { getAllUsersForAccount } from "@/ikon/utils/api/userService";
import AppSettingList from "./components/appSettingTable";


type UserDetails = {
  userName: string;
  userLogin: string;
  userEmail: string;
  userActive: boolean;
  userId: string;
};

async function SubscribedSoftwareNameMaps() {
  const accountId = await getActiveAccountId();

  const result = await getAllSubscribedSoftwaresForClient(
    accountId ?? "00000000-0000-0000-0000-000000000000"
  );

  if (result?.status === "success") {
   
    return result.text ?? [];
  }
  return [];
}

export default async function AppSettings() {
  const accountId = await getActiveAccountId();

  // USERS (for Manage Users later)
  const userDetails = await getAllUsersForAccount(accountId);
  const activeUsers: UserDetails[] = Object.values(userDetails || {})
    .filter((u: any) => u.userActive === true)
    .map((u: any) => ({
      userName: u.userName,
      userLogin: u.userLogin,
      userEmail: u.userEmail,
      userActive: u.userActive,
      userId: u.userId,
    }))
    .sort((a, b) => a.userName.localeCompare(b.userName));

  // APPS ONLY
  const baseSoftwareId = await getBaseSoftwareId();
  const subscribedApps = await SubscribedSoftwareNameMaps();
// console.log("Subscribed app raw:", subscribedApps[0]);

  const appsList = (subscribedApps || [])
    .filter(
      (app: any) =>
        app?.softwareId && app.softwareId !== baseSoftwareId
    )
    .map((app: any) => ({
      SOFTWARE_ID: app.softwareId,
      displayAppName: app.displayAppName || app.softwareName,
      repoName: app.softwareRepoName || "unknown-repo",
      softwareVersion: app.softwareVersion || "version unknown",
    }));

  return (
    <div className="flex flex-col gap-3 h-full overflow-hidden">
      <div>
        <div className="text-xl font-semibold">App Settings</div>
        <div>Manage your App's roles and Assignments.</div>
      </div>

      <div className="grow overflow-hidden">
        <AppSettingList apps={appsList} />
      </div>
    </div>
  );
}
