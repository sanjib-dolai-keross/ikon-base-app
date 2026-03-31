"use server";
import ikonBaseApi from "@/ikon/utils/api/ikonBaseApi";
import { getAllRoleForSoftwaresV2Props } from "@/ikon/utils/api/roleService/type";
import { apiRequest } from "../baseApiRequest";

export const getAllRoleForSoftwaresV2 = async ({
  softwareIds,
  repoName,
  softwareVersion,
}: {
  softwareIds: string[];
  repoName?: string;
  softwareVersion?: string;
}): Promise<getAllRoleForSoftwaresV2Props> => {
   let url = `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/${repoName}/v${softwareVersion}/role/active`;
  // let url = `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/digital-signature/v${softwareVersion}/role/active?`;
  // console.log("Constructed URL in getAllRoleForSoftwares:", url);
  const result = await apiRequest({ 
        method: "GET",
        url: url,
        isAutorizationRequired: true,
      });
  return result;
};

export const getGroupForRole = async ({
  roleId,
}: {
  roleId: string;
}): Promise<any> => {
  const result = await ikonBaseApi({
    service: "roleService",
    operation: "getGroupForRole",
    arguments_: [roleId],
  });
  return result.data;
};

export const getAllUsersForRoleMembership = async ({
  roleId,
  accountId,
}: {
  roleId: string;
  accountId: string;
}): Promise<any> => {
  const result = await ikonBaseApi({
    service: "roleService",
    operation: "getAllUsersForRoleMembership",
    arguments_: [roleId, accountId],
  });
  return result.data;
};

export const saveMembershipForUsers = async ({
  roleId,
  userIds,
  softwareId,
  accountId,
}: {
  roleId: string;
  userIds: string[];
  softwareId: string;
  accountId: string;
}): Promise<any> => {
  const result = await ikonBaseApi({
    service: "roleService",
    operation: "saveMembershipForUsers",
    arguments_: [roleId, userIds, softwareId, accountId],
  });
  return result.data;
};

export const getAllGroupForRoles = async ({
  roleIds,
}: {
  roleIds: Record<string, any>;
}): Promise<any> => {
  const result = await ikonBaseApi({
    service: "roleService",
    operation: "getAllGroupForRoles",
    arguments_: [roleIds],
  });
  return result.data;
};
