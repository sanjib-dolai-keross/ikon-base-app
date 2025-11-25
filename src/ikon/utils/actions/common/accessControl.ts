import {
  getAccessToken,
  getCurrentUserId,
} from "@/ikon/utils/actions/auth/index";
import jwt from "jsonwebtoken";
import { getActiveAccountId } from "@/ikon/utils/actions/account/index";
import { getValidAccessToken } from "../tokenManagement";

export const isUserInGroups = async (
  groupList: string[],
  type?: string,
  userId?: string
) => {
  const token = await getValidAccessToken();
  const decodedToken = jwt.decode(token);
  const userRoles = decodedToken.platformAccess.roles;
  console.log("roles");
  console.log(userRoles);
  if (type && type == "all") {
    const hasAllGroups = groupList?.every((group) => userRoles.includes(group));
    return hasAllGroups;
  } else {
    const isInAnyGroup = groupList?.some((group) => userRoles.includes(group));
    return isInAnyGroup;
  }
};

export const isPlatformAccount = async (accountId?: string) => {
  let platformAccountId = "b8bbe5c9-ad0d-4874-b563-275a86e4b818";
  let currAccountId = "";
  if (accountId) {
    currAccountId = accountId;
  } else {
    currAccountId = await getActiveAccountId();
  }
  return currAccountId === platformAccountId;
};
