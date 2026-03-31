// 'use client'
// import { DTColumnsProps, DTExtraParamsProps } from 'ikoncomponents'
// import React, { useEffect, useState } from 'react'
// import { AppSettingTableProps } from './type'
// import { DataTable } from 'ikoncomponents';
// import ManageUserTable from './manageUserTable';
// import ManageRolesTable from './manageRolesTable';
// import { DataTableCustomised } from "@/ikon/components/data-table-customised"

// export default function AppSettingTable({ data, allUserDetails }: any) {
//   const [openUsersTable, setOpenUserTable] = useState<boolean>(false);
//   const [openRolesTable, setOpenRolesTable] = useState<boolean>(false);
//   const [roleId, setRoleId] = useState<string>("");
//   const [softwareId, setSoftwareId] = useState<string>("");
//   const extraParams: DTExtraParamsProps = {
//     defaultGroups: ["displayAppName"],
//     grouping: false,
//     pagination: true,
//     paginationBar: true,
//     rowsPerPage: true,
//     numberOfRows: true,
//     pageSize: 10,
//     pageIndex: 0,
//     pageSizeArray: [10, 20, 30, 40, 50, 100],
//     actionMenu: {
//       items: [
//         {
//           label: "Manage Users",
//           onClick: (rowData) => {
//             setRoleId(rowData.ROLE_ID);
//             setOpenUserTable(true);
//           },
//         },
//       ],
//     },
//     groupActionMenu: {
//       items: [
//         {
//           label: "Role Access",
//           onClick: (rowData) => {
//             setSoftwareId(rowData.SOFTWARE_ID);
//             setOpenRolesTable(true);
//           },
//         },
//       ],
//     },
//   };

//   const AppSettingColumns: DTColumnsProps<AppSettingTableProps>[] = [
//     {
//       accessorKey: "displayAppName",
//       header: "Software Name",
//     },
//     {
//       accessorKey: "ROLE_NAME",
//       header: "Role Name",
//     },
//   ];
//   return (
//     <>
//       <ManageRolesTable
//         open={openRolesTable}
//         setOpen={setOpenRolesTable}
//         softwareId={softwareId}
//       />
//       <ManageUserTable
//         open={openUsersTable}
//         setOpen={setOpenUserTable}
//         roleId={roleId}
//         softwareId={softwareId}
//         activeUserDetails={allUserDetails}
//       />
//       <div className="py-4 space-y-4 w-full h-[calc(90vh-90px)] flex flex-col">
//       <DataTableCustomised
//         columns={AppSettingColumns}
//         data={data}
//         extraParams={extraParams}
//       />
//       </div>
//     </>
//   );
// }

// "use client";

// import React, { useState } from "react";
// import { Button } from "ikoncomponents";
// import { ChevronDown, ChevronRight } from "lucide-react";
// import { getAllRoleForSoftwaresV2 } from "@/ikon/utils/api/roleService";
// import ManageUsersModal from "./ManageUsersModal";
// import { get } from "http";
// import { getActiveAccountId } from "@/ikon/utils/actions/account";

// type AppRow = {
//   SOFTWARE_ID: string;
//   displayAppName: string;
// };

// type RoleRow = {
//   roleId: string;
//   roleName: string;
//   active: boolean;
// };

// export default function AppSettingList({ apps }: { apps: AppRow[] }) {
//   const [expandedAppId, setExpandedAppId] = useState<string | null>(null);
//   const [rolesMap, setRolesMap] = useState<Record<string, RoleRow[]>>({});
//   const [loadingAppId, setLoadingAppId] = useState<string | null>(null);
// const [openManageUsers, setOpenManageUsers] = useState(false);
// const [selectedRole, setSelectedRole] = useState<any>(null);

// const onManageUsers = (role: any) => {
//   setSelectedRole(role);
//   setOpenManageUsers(true);
// };

//   /* ---------------- TOGGLE APP ---------------- */
//   const toggleApp = async (appId: string) => {
//     // Collapse if already open
//     if (expandedAppId === appId) {
//       setExpandedAppId(null);
//       return;
//     }

//     setExpandedAppId(appId);
// const accountId = await getActiveAccountId();
//     // Fetch roles only once
//     if (!rolesMap[appId]) {
//       setLoadingAppId(appId);
//       try {
//         const result = await getAllRoleForSoftwaresV2({
//           softwareIds: [appId],
//         });

//         setRolesMap((prev) => ({
//           ...prev,
//           [appId]: Array.isArray(result)
//             ? result.map((r: any) => ({
//                 roleId: r.roleId,
//                 roleName: r.roleName,
//                 active: r.active,
//                   softwareId: appId,     // ← comes from expanded app
//                   accountId: accountId, // ← fetched above
//               }))
//             : [],
//         }));
//       } catch (err) {
//         console.error("Failed to fetch roles", err);
//       } finally {
//         setLoadingAppId(null);
//       }
//     }
//   };

//   return (
//     <div className="flex flex-col gap-2">
//       {apps.map((app) => {
//         const isOpen = expandedAppId === app.SOFTWARE_ID;
//         const roles = rolesMap[app.SOFTWARE_ID] || [];

//         return (
//           <div
//             key={app.SOFTWARE_ID}
//             className="border rounded-lg bg-background"
//           >
//             {/* ---------------- APP ROW ---------------- */}
//             <button
//               onClick={() => toggleApp(app.SOFTWARE_ID)}
//               className="w-full flex items-center justify-between px-4 py-3 hover:bg-muted"
//             >
//               <div className="flex items-center gap-2 font-medium">
//                 {isOpen ? (
//                   <ChevronDown size={18} />
//                 ) : (
//                   <ChevronRight size={18} />
//                 )}
//                 {app.displayAppName}
//               </div>
//             </button>

//             {/* ---------------- ROLES (INLINE) ---------------- */}
//             {isOpen && (
//               <div className="pl-10 pr-4 pb-3 flex flex-col gap-2">
//                 {loadingAppId === app.SOFTWARE_ID ? (
//                   <div className="text-sm text-muted-foreground">
//                     Loading roles...
//                   </div>
//                 ) : roles.length === 0 ? (
//                   <div className="text-sm text-muted-foreground">
//                     No roles found
//                   </div>
//                 ) : (
//                   roles.map((role) => (
//                     <div
//                       key={role.roleId}
//                       className="flex items-center justify-between py-1"
//                     >
//                       <span className="text-sm">
//                         • {role.roleName}
//                       </span>

//                       <Button
//                         size="sm"
//                         variant="outline"
//                        onClick={() => onManageUsers(role)}
//                       >
//                         Manage Users
//                       </Button>
//                     </div>
//                   ))
//                 )}
//               </div>
//             )}
//           </div>
//         );
//       })}
//       <ManageUsersModal
//   open={openManageUsers}
//   setOpen={setOpenManageUsers}
//   role={selectedRole}
// />

//     </div>
    
//   );
// }
"use client";

import React, { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import { Button } from "ikoncomponents";
import { Row } from "@tanstack/react-table";

import { DataTableCustomised } from "@/ikon/components/data-table-customised";
import { DTColumnsProps } from "@/ikon/components/data-table-customised/type";

import { getAllRoleForSoftwaresV2 } from "@/ikon/utils/api/roleService";
import { getActiveAccountId } from "@/ikon/utils/actions/account";

import ManageUsersModal from "./ManageUsersModal";
import RolesInnerRenderer from "./RolesInnerRenderer";

/* ================= TYPES ================= */

type AppRow = {
  SOFTWARE_ID: string;
  displayAppName: string;
  repoName: string;
  softwareVersion: string;
};

type RoleRow = {
  roleId: string;
  roleName: string;
  active: boolean;
  softwareId: string;
  accountId: string;
  repoName: string;
  softwareVersion: string;
};


/* ================= COMPONENT ================= */

export default function AppSettingTable({ apps }: { apps: AppRow[] }) {
  const [openManageUsers, setOpenManageUsers] = useState(false);
  const [selectedRole, setSelectedRole] = useState<RoleRow | null>(null);

  const onManageUsers = (role: RoleRow) => {
    setSelectedRole(role);
    setOpenManageUsers(true);
  };
  /* ================= TABLE COLUMNS ================= */

  const columns: DTColumnsProps<AppRow>[] = [
    {
      accessorKey: "displayAppName",
       header: () => <div style={{ textAlign: "center" }}>Software Name</div>,
        cell: ({ row }) => <span>{row.original?.displayAppName || "n/a"}</span>,
    },
    {
      accessorKey: "RoleName",
       header: () => <div style={{ textAlign: "center" }}>Role</div>,
        cell: ({ row }) => <span>{row.original?.displayAppName || "n/a"}</span>,
    },
    
  ];

  /* ================= CUSTOM EXPANDED CONTENT ================= */


  return (
    <>
    <div className="py-4 space-y-4 w-full h-[calc(90vh-90px)] flex flex-col">
      <DataTableCustomised
        columns={columns}
        data={apps}
        extraParams={{
         pagination: true,
        paginationBar: true,
        rowsPerPage: true,
        numberOfRows: true,
        pageSize: 10,
        pageIndex: 0,
        pageSizeArray: [10, 20, 30, 40, 50, 100],
        grouping: false,
        defaultGroups: ["displayAppName"],
        sorting: true,
        actionMenu: {
            items: [
              
            ],
        },
       customInnerRendererFn: (row) => [
  {
    __renderer: (
      <RolesInnerRenderer
        appId={row.original.SOFTWARE_ID}
        repoName={row.original.repoName}
        softwareVersion={row.original.softwareVersion}
        onManageUsers={onManageUsers}
      />
    ),
  },
],

          }}
      />
</div>
      <ManageUsersModal
        repoName={selectedRole?.repoName || ""}
        softwareVersion={selectedRole?.softwareVersion || ""}
        open={openManageUsers}
        setOpen={setOpenManageUsers}
        role={selectedRole}
      />
    </>
  );
}
