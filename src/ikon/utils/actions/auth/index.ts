"use server";
import { redirect } from "next/navigation";
import {
  GetLoggedInUserProfileDetailsReturnProps,
  GetLoggedInUserProfileReturnProps,
} from "@/ikon/utils/api/loginService/type";
import {
  getLoggedInUserProfile,
  getLoggedInUserProfileDetails,
  logout,
} from "@/ikon/utils/api/loginService";
import {
  clearAllCookieSession,
  getCookieSession,
  setCookieSession,
} from "@/ikon/utils/session/cookieSession";
import jwt from "jsonwebtoken";
import { setActiveAccountId } from "@/ikon/utils/actions/account";
import { LOGIN_PAGE_PATH } from "@/ikon/utils/config/urls";

export const setTicket = async (ticket: string) => {
  await setCookieSession("ticket", ticket);
};
export const getTicket = async (): Promise<string | undefined> => {
  return await getCookieSession("ticket");
};

export const getProfileData = async (): Promise<
  GetLoggedInUserProfileReturnProps & GetLoggedInUserProfileDetailsReturnProps
> => {
  let data1: GetLoggedInUserProfileReturnProps =
    {} as GetLoggedInUserProfileReturnProps;
  try {
    data1 = await getLoggedInUserProfile();
  } catch (error) {
    console.error(error);
  }
  let data2: GetLoggedInUserProfileDetailsReturnProps =
    {} as GetLoggedInUserProfileDetailsReturnProps;
  try {
    data2 = await getLoggedInUserProfileDetails();
  } catch (error) {
    console.error(error);
  }

  return { ...data1, ...data2 };
};

export async function signOut() {
  try {
    console.log("inside signout");
    //  await logout();
  } catch (error) {
    console.error(error);
  }
  await clearAllCookieSession();
  // redirect("/login")
  console.log("redirecting to login page");

  redirect(LOGIN_PAGE_PATH);
}

export const getCurrentUserId = async (): Promise<string> => {
  const currentUserId = await getCookieSession("currentUserId");
  return currentUserId || "";
};

export const setCurrentUserId = async (userId: string) => {
  await setCookieSession("currentUserId", userId);
};

export const setAccessToken = async (accessToken: string, expiresIn: any) => {
  // await setCookieSession("accessToken", accessToken);
  await setCookieSession("accessToken", accessToken, { maxAge: expiresIn });
};

export const getAccessToken = async (): Promise<string> => {
  const accessToken = await getCookieSession("accessToken");
  return accessToken || "";
};

export const setRefreshToken = async (refreshToken: string, expiresIn: any) => {
  // await setCookieSession("refreshToken", refreshToken);
  await setCookieSession("refreshToken", refreshToken, { maxAge: expiresIn });
};

export const getRefreshToken = async (): Promise<string> => {
  const refreshToken = await getCookieSession("refreshToken");
  return refreshToken || "";
};

export const setTemporaryToken = async (temporaryToken: string) => {
  await setCookieSession("temporaryToken", temporaryToken);
}

export const getTemporaryToken = async (): Promise<string> => {
  const temporaryToken = await getCookieSession("temporaryToken");
  return temporaryToken || "";
};

export const setAccessTokenExpiresIn = async (accessTokenExpiresIn: string) => {
  await setCookieSession("accessTokenExpiresIn", accessTokenExpiresIn);
};

export const getAccessTokenExpiresIn = async (): Promise<string> => {
  const accessToken = await getCookieSession("accessTokenExpiresIn");
  return accessToken || "";
};

export const setRefreshTokenExpiresIn = async (
  refreshTokenExpiresIn: string
) => {
  await setCookieSession("refreshTokenExpiresIn", refreshTokenExpiresIn);
};

export const getRefreshTokenExpiresIn = async (): Promise<string> => {
  const refreshToken = await getCookieSession("refreshTokenExpiresIn");
  return refreshToken || "";
};

export const setTokenRefreshedAt = async (tokenRefreshedAt: string) => {
  await setCookieSession("tokenRefreshedAt", tokenRefreshedAt);
};

export const getTokenRefreshedAt = async (): Promise<string> => {
  const tokenRefreshedAt = await getCookieSession("tokenRefreshedAt");
  return tokenRefreshedAt || "";
};
export const updateTokens = async (
  accessToken,
  refreshToken,
  accessTokenExpiresIn,
  refreshTokenExpiresIn
) => {
  await setAccessToken(accessToken, accessTokenExpiresIn);
  await setAccessTokenExpiresIn(accessTokenExpiresIn);

  await setRefreshToken(refreshToken, refreshTokenExpiresIn);
  await setRefreshTokenExpiresIn(refreshTokenExpiresIn);
  await setTokenRefreshedAt(Date.now().toString());

  const decodedToken = jwt.decode(accessToken);
  const activeUserId = decodedToken?.sub;

  await setCurrentUserId(activeUserId); // loginV2

  const activeAccountId = decodedToken?.activeAccountId;

  await setActiveAccountId(activeAccountId);

  // this.tokenRefreshedAt = Date.now();
};

export const updateTemporaryToken = async (
   temporaryToken
) => {
  await setTemporaryToken(temporaryToken);
};
