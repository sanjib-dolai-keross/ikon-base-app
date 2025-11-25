import { getActiveAccountId } from "@/ikon/utils/actions/account";
import { getCurrentSoftwareId } from "@/ikon/utils/actions/software";
import { getUserDashboardPlatformUtilData } from "@/ikon/utils/actions/users";
import { getAllUsersForAccount } from "@/ikon/utils/api/userService";
import { NextResponse } from "next/server";

export async function GET() {
  // try {
  //     const softwareId = await getCurrentSoftwareId();
  //     const userDetailsMap = await getUserDashboardPlatformUtilData({ softwareId });
  //     return NextResponse.json(userDetailsMap)
  // } catch (error) {
  //     console.error(error);
  //     return NextResponse.error()
  // }
  try {
    const accountId = await getActiveAccountId();
    console.log("------user list route--------");
    const data = await getAllUsersForAccount(accountId);
    const userDetailsMap = Object.fromEntries(
      data
        .filter((user: any) => user.userId)
        .map((user: any) => [
          user.userId,
          { ...user, userThumbnail: user.userThumbnail ?? "" },
        ])
    );
    return NextResponse.json(userDetailsMap);
  } catch (error) {
    console.error(error);
    return NextResponse.error();
  }
}
