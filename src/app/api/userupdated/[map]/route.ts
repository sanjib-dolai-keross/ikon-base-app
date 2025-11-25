export const dynamic = "force-static";
import { getActiveAccountId } from "@/ikon/utils/actions/account";
import { getAllUsersForAccount } from "@/ikon/utils/api/userService";
import { NextRequest, NextResponse } from "next/server";

export async function GET(
  req: NextRequest,
  { params }: { params: { map: string } }
) {
  console.log(`------ Fetching data for map:  ${params.map} --------`);

  try {
    const { map } = params;

    const accountId = await getActiveAccountId();
    const data = await getAllUsersForAccount(accountId);

    if (map === "userIdWiseUserDetailsMap") {
      const userIdWiseUserDetailsMap = data.text.reduce((acc, user) => {
        acc[user.userId] = user;
        return acc;
      }, {});
      return userIdWiseUserDetailsMap;
    } else {
      return NextResponse.json({ error: "Invalid map" }, { status: 400 });
    }
  } catch (error) {
    console.error(error);
    return NextResponse.error();
  }
}
