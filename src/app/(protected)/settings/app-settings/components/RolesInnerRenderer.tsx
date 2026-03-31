"use client";

import React, { useEffect, useState } from "react";
import { Button, LoadingSpinner } from "ikoncomponents";
import { getAllRoleForSoftwaresV2 } from "@/ikon/utils/api/roleService";
import { getActiveAccountId } from "@/ikon/utils/actions/account";

type RoleRow = {
  roleId: string;
  roleName: string;
  active: boolean;
  softwareId: string;
  accountId: string;
  repoName: string;
  softwareVersion: string;
};

export default function RolesInnerRenderer({
  appId,
  onManageUsers,
  repoName,
  softwareVersion,
}: {
  appId: string;
  onManageUsers: (role: RoleRow) => void;
  repoName: string;
  softwareVersion: string;
}) {
    console.log("RolesInnerRenderer received repoName:", repoName);
    console.log("RolesInnerRenderer received softwareVersion:", softwareVersion);
  const [roles, setRoles] = useState<RoleRow[]>([]);
  const [loading, setLoading] = useState(true);
console.log("RolesInnerRenderer rendered for appId:", appId);
  useEffect(() => {
    let mounted = true;

    async function loadRoles() {
      try {
        const accountId = await getActiveAccountId();
        const result = await getAllRoleForSoftwaresV2({
          softwareIds: [appId],
          repoName: repoName,
          softwareVersion: softwareVersion, 
        });

        if (mounted && Array.isArray(result)) {
          setRoles(
            result.map((r: any) => ({
              roleId: r.roleId,
              roleName: r.roleName,
              active: r.active,
              softwareId: appId,
              accountId,
            }))
          );
        }
      } catch (e) {
        console.error("Failed to load roles", e);
      } finally {
        mounted && setLoading(false);
      }
    }

    loadRoles();
    return () => {
      mounted = false;
    };
  }, [appId]);

  if (loading) {
    return (
      <div className="px-10 py-4">
        <LoadingSpinner size={24} />
      </div>
    );
  }

  if (roles.length === 0) {
    return (
      <div className="px-10 py-4 text-sm text-muted-foreground">
        No roles found
      </div>
    );
  }

  return (
    <div className="px-10 py-3 space-y-2 bg-muted/30">
      {roles.map((role) => (
        <div
          key={role.roleId}
          className="flex items-center justify-between"
        >
          <span className="text-sm">• {role.roleName}</span>

         <Button
  onClick={() =>
    onManageUsers({
      ...role,
      softwareId: appId,
      repoName,
      softwareVersion,
    })
  }
>
  Manage Users
</Button>

        </div>
      ))}
    </div>
  );
}
