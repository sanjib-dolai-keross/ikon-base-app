"use server";

import { apiRequest } from "@/ikon/utils/api/baseApiRequest";

/* ================= USERS ================= */

export async function getAllUsersServer() {
  const url = `${process.env.IKON_API_BASE_URL}/platform/user/current`;

  return apiRequest({
    method: "GET",
    url,
    isAutorizationRequired: true,
  });
}

/* ================= MEMBERSHIP ================= */

export async function getRoleMembershipServer(roleId: string, repoName: string, softwareVersion: string) {
  console.log("getRoleMembershipServer called with:", { roleId, repoName, softwareVersion });
  const url = `${process.env.IKON_API_BASE_URL}/${repoName}/v${softwareVersion}/role/${roleId}/membership`;
console.log("Constructed URL:.................................", url);
  return apiRequest({
    method: "GET",
    url,
    isAutorizationRequired: true,
  });
}

/* ================= SAVE ================= */

export async function saveRoleMembershipServer(
  roleId: string,
  repoName: string,
  softwareVersion: string,
  payload: {
    accountId: string;
    softwareId: string;
    userIds: string[];
  }
) {
  console.log("save role repo name and software version:........", repoName, softwareVersion);
  const url = `${process.env.IKON_API_BASE_URL}/${repoName}/v${softwareVersion}/role/${roleId}/membership`;
console.log("saveRoleMembershipServer called with URL:", url);
  return apiRequest({
    method: "POST",
    url,
    body: payload,
    isAutorizationRequired: true,
  });
}
