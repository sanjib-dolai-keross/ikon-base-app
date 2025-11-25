"use server";
import { cache } from "react";
import {
  getMyInstancesV2,
  getParameterizedDataForTaskId,
} from "@/ikon/utils/api/processRuntimeService";
import {
  GroupDetailsProps,
  GroupWiseUserDetailsMapProps,
  RoleDetailsProps,
  RoleWiseUserDetailsMapProps,
  UserDashboardPlatformUtilParamsProps,
  UserIdWiseUserDetailsMapProps,
} from "@/ikon/utils/actions/users/type";
import {
  getBaseSoftwareId,
  getCurrentSoftwareId,
} from "@/ikon/utils/actions/software";
import { getProfileData } from "@/ikon/utils/actions/auth";
import { cookies } from "next/headers";
import { getActiveAccountId } from "@/ikon/utils/actions/account";
import { getAllUsersForAccount } from "@/ikon/utils/api/userService";

// ----------------- after microservices --------------------------//

export const testCachedFunction = cache(async (): Promise<any> => {
  const accountId = await getActiveAccountId();
  const res = await getAllUsersForAccount(accountId);

  if (res.status == "success") {
    const userIdWiseUserDetailsMap = res.text.reduce((acc, user) => {
      acc[user.userId] = user;
      return acc;
    }, {});
    return userIdWiseUserDetailsMap;
  }
  return {};
});

export const getUserIdWiseUserDetailsMap =
  async (): Promise<UserIdWiseUserDetailsMapProps> => {
    const cookieStore = await cookies();
    const cookieHeader = cookieStore
      .getAll()
      .map(({ name, value }) => `${name}=${value}`)
      .join("; "); // Convert to a valid Cookie header string

    const map = "userIdWiseUserDetailsMap";

    // Fetch API with cookies
    const resp = await fetch(
      `${process.env.NEXT_BASE_PATH}/api/userupdated/userIdWiseUserDetailsMap`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Cookie: cookieHeader, // ✅ Send all cookies
        },
        cache: "force-cache",
        next: {
          revalidate: 600,
          tags: ["userMap"],
        },
      }
    );

    if (!resp.ok) throw new Error("Failed to fetch users");

    return resp.json();
  };

// export const getUserIdWiseUserDetailsMap =
//   async (): Promise<UserIdWiseUserDetailsMapProps> => {
//     const cookieStore = await cookies();
//     const cookieHeader = cookieStore
//       .getAll()
//       .map(({ name, value }) => `${name}=${value}`)
//       .join("; "); // Convert to a valid Cookie header string

//     // Fetch API with cookies
//     const resp = await fetch(`${process.env.NEXT_BASE_PATH}/api/user/list`, {
//       method: "GET",
//       headers: {
//         "Content-Type": "application/json",
//         Accept: "application/json",
//         Cookie: cookieHeader, // ✅ Send all cookies
//       },
//       cache: "force-cache",
//       next: {
//         revalidate: 600,
//         tags: ["userMap"],
//       },
//     });

//     if (!resp.ok) throw new Error("Failed to fetch users");

//     return resp.json();
//   };

export const getUserDashboardPlatformUtilData = async (
  parameters: UserDashboardPlatformUtilParamsProps
): Promise<any> => {
  const baseSoftwareId = await getBaseSoftwareId();
  const utilInstances = await getMyInstancesV2({
    processName: "User Dashboard Platform Util - All For Next",
    projections: null,
    softwareId: baseSoftwareId,
  });
  const taskId = utilInstances[0].taskId;
  const userDetailsMap = await getParameterizedDataForTaskId<any>({
    taskId,
    parameters,
  });
  return userDetailsMap;
};

// export const getUserIdWiseUserDetailsMap =
//   async (): Promise<UserIdWiseUserDetailsMapProps> => {
//     const cookieStore = await cookies();
//     const cookieHeader = cookieStore
//       .getAll()
//       .map(({ name, value }) => `${name}=${value}`)
//       .join("; "); // Convert to a valid Cookie header string

//     // Fetch API with cookies
//     const resp = await fetch(`${process.env.NEXT_BASE_PATH}/api/user/list`, {
//       method: "GET",
//       headers: {
//         "Content-Type": "application/json",
//         Accept: "application/json",
//         Cookie: cookieHeader,
//       },
//       cache: "force-cache",
//       next: {
//         revalidate: 600,
//         tags: ["userMap"],
//       },
//     });

//     if (!resp.ok) throw new Error("Failed to fetch users");

//     return resp.json();
//   };

export const getGroupNameWiseUserDetailsMap = async (
  groupNames?: string[]
): Promise<GroupWiseUserDetailsMapProps> => {
  const cookieStore = await cookies();
  const cookieHeader = cookieStore
    .getAll()
    .map(({ name, value }) => `${name}=${value}`)
    .join("; "); // Convert to a valid Cookie header string

  // Fetch API with cookies
  const resp = await fetch(`${process.env.NEXT_BASE_PATH}/api/user/groups`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      Cookie: cookieHeader, // ✅ Send all cookies
    },
    cache: "force-cache",
    body: JSON.stringify(groupNames),
    next: {
      revalidate: 600,
    },
  });

  if (!resp.ok) throw new Error("Failed to fetch roles");

  return resp.json();
};

export const getGroupIdWiseUserDetailsMap = async (
  groupIds?: string[]
): Promise<GroupWiseUserDetailsMapProps> => {
  const softwareId = await getCurrentSoftwareId();
  const userDetailsMap = await getUserDashboardPlatformUtilData({
    softwareId,
    isGroupIdWiseUserDetailsMap: true,
    groupIds,
  });
  return userDetailsMap;
};

export const getUsersByGroupName = async (
  groupName: string
): Promise<GroupDetailsProps> => {
  const cookieStore = await cookies();
  const cookieHeader = cookieStore
    .getAll()
    .map(({ name, value }) => `${name}=${value}`)
    .join("; "); // Convert to a valid Cookie header string

  // Fetch API with cookies
  const resp = await fetch(
    `${process.env.NEXT_BASE_PATH}/api/user/group/${groupName}`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Cookie: cookieHeader, // ✅ Send all cookies
      },
      cache: "force-cache",
      next: {
        revalidate: 600,
      },
    }
  );

  if (!resp.ok) throw new Error("Failed to fetch groups");

  return resp.json();
};

export const getUsersByGroupId = cache(
  async (groupId: string): Promise<GroupDetailsProps> => {
    const softwareId = await getCurrentSoftwareId();
    const userDetailsMap = await getUserDashboardPlatformUtilData({
      softwareId,
      isGroupIdWiseUserDetailsMap: true,
      groupIds: [groupId],
    });
    return userDetailsMap && Object.values(userDetailsMap)?.[0];
  }
);

export const getRoleNameWiseUserDetailsMap = async (
  roleNames?: string[]
): Promise<RoleWiseUserDetailsMapProps> => {
  const cookieStore = await cookies();
  const cookieHeader = cookieStore
    .getAll()
    .map(({ name, value }) => `${name}=${value}`)
    .join("; "); // Convert to a valid Cookie header string

  // Fetch API with cookies
  const resp = await fetch(`${process.env.NEXT_BASE_PATH}/api/user/roles`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      Cookie: cookieHeader, // ✅ Send all cookies
    },
    cache: "force-cache",
    body: JSON.stringify(roleNames),
    next: {
      revalidate: 600,
    },
  });

  if (!resp.ok) throw new Error("Failed to fetch roles");

  return resp.json();
};

export const getRoleIdWiseUserDetailsMap = cache(
  async (roleIds?: string[]): Promise<RoleWiseUserDetailsMapProps> => {
    const softwareId = await getCurrentSoftwareId();
    const userDetailsMap = await getUserDashboardPlatformUtilData({
      softwareId,
      isRoleIdWiseUserDetailsMap: true,
      roleIds,
    });
    return userDetailsMap;
  }
);

export const getUsersByRoleName = async (
  roleName: string
): Promise<RoleDetailsProps> => {
  const cookieStore = await cookies();
  const cookieHeader = cookieStore
    .getAll()
    .map(({ name, value }) => `${name}=${value}`)
    .join("; "); // Convert to a valid Cookie header string

  // Fetch API with cookies
  const resp = await fetch(
    `${process.env.NEXT_BASE_PATH}/api/user/role/${roleName}`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Cookie: cookieHeader, // ✅ Send all cookies
      },
      cache: "force-cache",
      next: {
        revalidate: 600,
      },
    }
  );

  if (!resp.ok) throw new Error("Failed to fetch roles");

  return resp.json();
};

export const getUsersByRoleId = cache(
  async (roleId: string): Promise<RoleDetailsProps> => {
    const softwareId = await getCurrentSoftwareId();
    const userDetailsMap = await getUserDashboardPlatformUtilData({
      softwareId,
      isRoleIdWiseUserDetailsMap: true,
      roleIds: [roleId],
    });
    return userDetailsMap && Object.values(userDetailsMap)?.[0];
  }
);

export const getUserRoles = async (userId?: string): Promise<any> => {
  userId = userId || (await getProfileData()).USER_ID;
  const cookieStore = await cookies();
  const cookieHeader = cookieStore
    .getAll()
    .map(({ name, value }) => `${name}=${value}`)
    .join("; "); // Convert to a valid Cookie header string

  // Fetch API with cookies
  const resp = await fetch(
    `${process.env.NEXT_BASE_PATH}/api/user/${userId}/roles`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Cookie: cookieHeader, // ✅ Send all cookies
      },
      cache: "force-cache",
      next: {
        revalidate: 600,
      },
    }
  );

  if (!resp.ok) throw new Error("Failed to fetch roles");

  return resp.json();
};

export const getUserGroups = async (userId?: string): Promise<any> => {
  const cookieStore = await cookies();
  const cookieHeader = cookieStore
    .getAll()
    .map(({ name, value }) => `${name}=${value}`)
    .join("; "); // Convert to a valid Cookie header string

  // Fetch API with cookies
  const resp = await fetch(
    `${process.env.NEXT_BASE_PATH}/api/user/${userId}/groups`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Cookie: cookieHeader, // ✅ Send all cookies
      },
      //SANJIB WILL CHECK THIS BEFORE MERGING
      // cache: "force-cache",
      // next: {
      //   revalidate: 600,
      //   tags: ["userGroups"],
      // },
    }
  );

  if (!resp.ok) throw new Error("Failed to fetch groups");

  return resp.json();
};
