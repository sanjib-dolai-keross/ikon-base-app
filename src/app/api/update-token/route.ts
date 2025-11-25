import { NextResponse } from "next/server";
import { getTokenRefreshedAt, updateTokens } from "@/ikon/utils/actions/auth";
import { cookies } from "next/headers";

export async function POST(req: Request) {
  try {
    console.log("Update token request received");
    const result = await req.json();
    if (!result || result.error) {
      return NextResponse.json(
        { error: "Failed to refresh token" },
        { status: 401 }
      );
    }

    await updateTokens(
      result.accessToken,
      result.refreshToken,
      result.expiresIn,
      result.refreshExpiresIn
    );
    const newTime = await getTokenRefreshedAt();
  } catch (error) {
    console.error("Error updating token:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function GET() {
  const sessionToken = (await cookies()).get("tokenRefreshedAt")?.value;
  console.log("inside GET function");
  return NextResponse.json({ sessionToken });
}

// export async function GET() {
//   // const cookie = await getCookieSession("tokenRefreshedAt");
//   const cookie = await getTokenRefreshedAt();
//   console.log("newTime get function" + cookie);
//   return NextResponse.json({
//     tokenRefreshedAt: cookie,
//   });
//   // // const cookieStore = await cookies();
//   // const newTime = await getTokenRefreshedAt();
//   // console.log("newTime           get function" + newTime);

//   // return NextResponse.json({
//   //   // refreshToken: cookieStore.get("refreshToken")?.value || null,
//   //   // accessTokenExpiresIn:
//   //   //   cookieStore.get("accessTokenExpiresIn")?.value || null,
//   //   // refreshTokenExpiresIn:
//   //   //   cookieStore.get("refreshTokenExpiresIn")?.value || null,
//   //   tokenRefreshedAt: newTime,
//   // });
// }
