"use server";
import { redirect } from "next/navigation";
import {
  clearAllCookieSession,
  getCookieSession,
  setCookieSession,
} from "../../session/cookieSession";
import { TokenResponse } from "./types";
import { jwtDecode } from "jwt-decode";

interface AccessTokenOptionsProps {
  isNotLogOutWhenExpire?: boolean;
  isSetToken?: boolean;
}

// Prevent multiple refresh calls at once
let refreshPromise: Promise<string | null> | null = null;

export async function getValidAccessToken(
  options?: AccessTokenOptionsProps
): Promise<string | null> {
  const accessToken = await getCookieSession("accessToken");

  console.log("Access Token....:");
  const refreshToken = await getCookieSession("refreshToken");

  console.log("Refresh Token...");

  console.log(
    "Before Return Access Token:..............................................."
  );
  if (accessToken) return accessToken;

  console.log(
    "After Return Access Token:..............................................."
  );

  if (refreshToken) {
    console.log("Refreshing access token using refresh token...", refreshToken);
    if (!refreshPromise) {
      refreshPromise = refreshAccessToken(refreshToken, true);
      refreshPromise.finally(() => (refreshPromise = null));
    }
    return await refreshPromise;
  }

  if (!options?.isNotLogOutWhenExpire) {
    await logOut();
  }

  return null;
}

async function refreshAccessToken(
  refreshToken: string,
  isSetToken?: boolean
): Promise<string | null> {
  try {
    console.log("Refreshing access token...");

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/platform/auth/refresh-token`,
      {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ refreshToken }),
      }
    );

    console.log("Refresh Token API Response:", response.status);

    if (!response.ok) return null;

    const {
      accessToken,
      refreshToken: newRefreshToken,
      expiresIn,
      refreshExpiresIn,
    }: TokenResponse = await response.json();

    //  Always set new access token
    await setCookieSession("accessToken", accessToken, {
      maxAge: expiresIn,
    });

    //  IMPORTANT: Save the rotated refresh token
    if (newRefreshToken) {
      await setCookieSession("refreshToken", newRefreshToken, {
        maxAge: refreshExpiresIn,
      });
      console.log("Refresh token rotated & updated.");
    }

    console.log(" Access token refreshed successfully.");
    return accessToken;
  } catch (error) {
    console.error("Failed to refresh access token:", error);
    return null;
  }
}

export async function decodeAccessToken() {
  const accessToken = await getValidAccessToken();
  return accessToken ? jwtDecode(accessToken) : null;
}

export async function logOut() {
  await clearAllCookieSession();
  console.log("Logging out...");
  redirect("/login.html");
}

// "use server";
// import { redirect } from "next/navigation";
// import { resetRefreshToken } from "@/ikon/utils/api/loginService";
// import {
//   getAccessToken,
//   getAccessTokenExpiresIn,
//   getRefreshTokenExpiresIn,
//   getTokenRefreshedAt,
//   signOut,
// } from "@/ikon/utils/actions/auth";
// import { LOGIN_PAGE_PATH } from "@/ikon/utils/config/urls";

// export const getValidAccessToken = async () => {
//   //await fetchSession();
//   console.log("--------getValidAccessToken--------------");
//   const accessExpired = await isAccessTokenExpired();

//   if (accessExpired) {
//     const refreshExpired = await isRefreshTokenExpired();

//     if (refreshExpired) {
//       // redirect to login
//       console.log("access and refresh tokens expired");
//       await signOut();

//       redirect(LOGIN_PAGE_PATH);
//     } else {
//       //update refresh token

//       const res = await resetRefreshToken();

//       if (res.status == "success") {
//         return res.text.accessToken;
//       }
//     }
//   } else {
//     return await getAccessToken();
//   }
// };

// export const isAccessTokenExpired = async () => {
//   const tokenRefreshedAt = await getTokenRefreshedAt();

//   const accessTokenExpiresIn =
//     parseInt(await getAccessTokenExpiresIn(), 10) * 1000;

//   const elapsedTime = Date.now() - parseInt(tokenRefreshedAt, 10);

//   return elapsedTime >= accessTokenExpiresIn;
// };

// // is refresh token expired

// export const isRefreshTokenExpired = async () => {
//   const tokenRefreshedAt = await getTokenRefreshedAt();
//   const refreshTokenExpiresIn =
//     parseInt(await getRefreshTokenExpiresIn(), 10) * 100;
//   const elapsedTime = Date.now() - parseInt(tokenRefreshedAt, 10);

//   return elapsedTime >= refreshTokenExpiresIn;
// };
// async function fetchSession() {
//   console.log("NEXT_BASE_PATH############## -- ", process.env.NEXT_BASE_PATH);
//   const response = await fetch(
//     `${process.env.NEXT_BASE_PATH}/api/update-token`
//   );
//   const data = await response.json();
// }
// "use server";

// import { cookies } from "next/headers";
// import { redirect } from "next/navigation";
// import { LOGIN_PAGE_PATH } from "@/ikon/utils/config/urls";
// import { resetRefreshToken } from "@/ikon/utils/api/loginService";

// export async function getValidAccessToken() {
//   const cookieStore = cookies();

//   const accessToken = (await cookieStore).get("ikoncloud_next_accessToken")?.value;
//   const refreshedAt = Number((await cookieStore).get("ikoncloud_next_tokenRefreshedAt")?.value || 0);
//   const accessExpiresIn = Number((await cookieStore).get("ikoncloud_next_accessTokenExpiresIn")?.value || 0) * 1000;

//   const accessStillValid = Date.now() - refreshedAt < accessExpiresIn;
//   if (accessStillValid && accessToken) {
//     return accessToken;
//   }

//   // Access expired → Attempt refresh
//   const refreshToken = (await cookieStore).get("ikoncloud_next_refreshToken")?.value;
//   const refreshExpiresIn = Number((await cookieStore).get("ikoncloud_next_refreshTokenExpiresIn")?.value || 0) * 1000;
//   const refreshStillValid = Date.now() - refreshedAt < refreshExpiresIn;

//   if (!refreshStillValid || !refreshToken) {
//     // Refresh token also expired → logout
//     (await
//       // Refresh token also expired → logout
//       cookieStore).delete("ikoncloud_next_accessToken");
//     (await cookieStore).delete("ikoncloud_next_refreshToken");
//     redirect(LOGIN_PAGE_PATH);
//   }

//   const res = await resetRefreshToken();

//   if (res.status !== "success") {
//     redirect(LOGIN_PAGE_PATH);
//   }

//   // Save new access token & timestamp
//   (await
//     // Save new access token & timestamp
//     cookieStore).set("ikoncloud_next_accessToken", res.text.accessToken, { httpOnly: true, path: "/" });
//   (await cookieStore).set("ikoncloud_next_tokenRefreshedAt", Date.now().toString(), { httpOnly: true, path: "/" });

//   return res.text.accessToken;
// }
