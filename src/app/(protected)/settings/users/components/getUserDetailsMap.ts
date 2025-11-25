"use server";
import { getActiveAccountId } from "@/ikon/utils/actions/account";

import { getAllUsersForAccount } from "@/ikon/utils/api/userService";

export async function getUserDetailsMap() {
  const accountId = await getActiveAccountId();
  const userDetailsMap = await getAllUsersForAccount(accountId);

  return userDetailsMap;
}
