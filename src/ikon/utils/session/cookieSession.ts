"use server";
import { cookies } from "next/headers";
import { cookiePrefix } from "@/ikon/utils/config/const";

export async function setCookieSession(
  sessionName: string,
  data: string,
  options?: any
) {
  const cookieStore = await cookies();

  cookieStore.set(cookiePrefix + sessionName, data, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    domain: process.env.NEXT_PUBLIC_COOKIE_DOMAIN,
    expires: options?.expires,
    maxAge: options?.maxAge,
  });
}

export async function getCookieSession(
  sessionName: string
): Promise<string | undefined> {
  const cookieStore = await cookies();
  const cookie = cookieStore.get(cookiePrefix + sessionName)?.value;
  return cookie;
}

export async function clearCookieSession(sessionName: string) {
  const cookieStore = await cookies();
  cookieStore.delete(cookiePrefix + sessionName);
}

export async function clearAllCookieSession() {
  console.log("inside clearAllCookieSession");
  const cookieStore = await cookies();
  cookieStore.getAll().forEach((cookie) => {
    console.log("each cookie");
    console.log(cookie);
    console.log(cookiePrefix);

    if (cookie.name.startsWith(cookiePrefix)) {
      console.log("inside delete");
      cookieStore.delete(cookie.name);
    }
  });
}
