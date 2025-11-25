"use server";
import { getActiveAccountId } from "@/ikon/utils/actions/account";

export default async function RoleMembershipInfo({
  userId,
}: {
  userId: string;
}) {
  const currentAccountId = await getActiveAccountId();
  // const responseGroupMembership = await getUserGroupMembershipV2({
  //     userId: userId
  // })
  // if (responseGroupMembership.length > 0) {
  //     const allRoleMembershipForUser = await getAllRoleMembershipForUser({
  //         userId: userId,
  //         accountId: currentAccountId
  //     })
  //     return allRoleMembershipForUser;
  // }
  // return null;
}
