import { getAccountTree } from "@/ikon/utils/api/accountService";
import { NextRequest, NextResponse } from "next/server";
import { cookiePrefix } from "@/ikon/utils/config/const";
import { getLoggedInUserProfile } from "@/ikon/utils/api/loginService";
import {
  getRefreshTokenExpiresIn,
  getTokenRefreshedAt,
} from "@/ikon/utils/actions/auth";
import { LOGIN_PAGE_PATH } from "@/ikon/utils/config/urls";

const loginUrl = new URL(LOGIN_PAGE_PATH).pathname;

// 1. Allow public routes including static files
const publicRoutes = [
  loginUrl,
  "/login2/",
  "/login",
  "/signUpNewUser",
  "/forgot-password",
  "/otp",
  "/login.html",
  "/login.css", // Allow all CSS files
  "/login.js", // Allow all JS files
  "/signUpNewUser.html",
];

export default async function middleware(req: NextRequest) {
  const nextResponse = NextResponse.next();
  const path = req.nextUrl.pathname;
  const isPublicRoute = publicRoutes.includes(path);
  console.log("--------------path ---------------------");
  console.log(path);
  console.log("isPublicRoute: --", isPublicRoute);

  // 2. Check authentication status via cookies
  const tokenRefreshedAt = await getTokenRefreshedAt();

  let userSessionExpired = false;
  const refreshTokenExpiresIn =
    parseInt(await getRefreshTokenExpiresIn(), 10) * 100;
  const elapsedTime = Date.now() - parseInt(tokenRefreshedAt, 10);

  if (elapsedTime >= refreshTokenExpiresIn) {
    userSessionExpired = true;
  }

  const ticket = req.cookies.get(cookiePrefix + "ticket");

  const currentUserId = req.cookies.get(cookiePrefix + "");

  //
  // if (!isPublicRoute && (userSessionExpired || Number.isNaN(elapsedTime))) {
  //   console.log("line - 36");

  //   return NextResponse.redirect(
  //     new URL(`${loginUrl}?sessionExpired=true`, req.nextUrl.origin),
  //     {
  //       status: 303,
  //     }
  //   );
  // }

  if (!isPublicRoute && ticket) {
    const currentUserId = req.cookies.get(cookiePrefix + "currentUserId");
    if (!currentUserId) {
      try {
        const profile = await getLoggedInUserProfile();
        nextResponse.cookies.set(
          cookiePrefix + "currentUserId",
          profile.USER_ID
        );
      } catch (error) {
        console.error("Error fetching profile data:", error);

        return NextResponse.redirect(new URL(loginUrl, req.url));
      }
    }

    const activeAccountId = req.cookies.get(cookiePrefix + "activeAccountId");
    if (!activeAccountId) {
      try {
        const account = await getAccountTree();
        nextResponse.cookies.set(
          cookiePrefix + "activeAccountId",
          account.ACCOUNT_ID
        );
      } catch (error) {
        console.error("Error fetching account tree:", error);
        return NextResponse.redirect(new URL(loginUrl, req.url));
      }
    }
  }

  return nextResponse;
}

// 2. Ensure static files are not blocked by middleware
export const config = {
  matcher: [
    `/((?!_next|assets|api|public|css|js|html).*)`, // Exclude static and API routes
  ],
};
