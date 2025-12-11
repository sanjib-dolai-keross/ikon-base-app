import { NextRequest, NextResponse } from "next/server";
import { getValidAccessToken } from "./ikon/utils/actions/tokenManagement";
import { clearAllCookieSession } from "./ikon/utils/session/cookieSession";
const loginUrl =
  process.env.IKON_LOGIN_PAGE_URL ||
  process.env.DEV_TOOL_BASE_PATH + "/login.html";
//console.log("Middleware login URL:", loginUrl);

// 1. Specify public routes
const publicRoutes = [
  "/login.html",
  "/actuator/health",
  "/api/actuator-health",
];

export default async function middleware(req: NextRequest) {
  const nextResponse = NextResponse.next();

  const path = req.nextUrl.pathname;
  // console.log("Middleware checking path:......................", path);
const isPublicRoute = publicRoutes.some(route => path.startsWith(route));

  // 2. Check authentication status via cookies
  const accessToken = await getValidAccessToken({
    isNotLogOutWhenExpire: true,
    isSetToken: true,
  });

  if (!isPublicRoute && !accessToken) {
    await clearAllCookieSession();
    return NextResponse.redirect(new URL(loginUrl, req.url));
  }

  // if (!isPublicRoute && accessToken) {

  // }

  return nextResponse;
}

export const config = {
  matcher: ["/((?!_next|assets|api|login.css|login.js).*)"], // Exclude static and API routes
};
