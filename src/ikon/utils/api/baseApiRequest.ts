"use server";
import { revalidateTag } from "next/cache";
import { getValidAccessToken } from "@/ikon/utils/actions/tokenManagement";
import { resetRefreshToken } from "@/ikon/utils/api/loginService";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";

interface ApiRequestOptions {
  method: "GET" | "POST" | "PATCH" | "PUT" | "DELETE";
  url: string;
  body?: any;
  headers?: Record<string, string>;
  cacheOptions?: RequestCache;
  revalidateTags?: string[];
  nextTags?: string[];
  isAutorizationRequired?: boolean;
}

/**
 * Generic API request function
 */

export const apiRequest = async ({
  method,
  url,
  body,
  headers = { "Content-Type": "application/json" },
  cacheOptions,
  revalidateTags = [],
  nextTags = [],
  isAutorizationRequired = false,
}: ApiRequestOptions) => {
  try {
    let updatedHeaders = { ...headers };

    //  Add Access Token if required
    if (isAutorizationRequired) {
      const accessToken = await getValidAccessToken();
      if (accessToken) {
        updatedHeaders["Authorization"] = `Bearer ${accessToken}`;
      }
    }

    //  Pass cookies (for refresh & session continuity)
    const cookieStore = cookies();
    const cookieHeader = (await cookieStore)
      .getAll()
      .map((c) => `${c.name}=${c.value}`)
      .join("; ");
    updatedHeaders["Cookie"] = cookieHeader;

    // Body handling
    let requestBody: BodyInit | undefined =
      body instanceof FormData ? body : body ? JSON.stringify(body) : undefined;

    if (body instanceof FormData) delete updatedHeaders["Content-Type"];

    const requestObj = {
      method,
      headers: updatedHeaders,
      ...(body ? { body: requestBody } : {}),
      ...(cacheOptions ? { cache: cacheOptions } : {}),
      ...(nextTags.length > 0 ? { next: { tags: nextTags } } : {}),
      credentials: "include",
    };

    // console.log("---- API Request:", url, requestObj);

    let response = await fetch(url, requestObj);

    //  If access token expired -> try refresh
    if (response.status === 401) {
      console.log("Access token expired → Trying refresh...");

      const refreshResult = await resetRefreshToken();

      if (refreshResult?.status === "success") {
        console.log("Token refreshed → retrying request");

        // Set new token for retry
        const newAccessToken = refreshResult.text.accessToken;
        updatedHeaders["Authorization"] = `Bearer ${newAccessToken}`;

        response = await fetch(url, {
          ...requestObj,
          headers: updatedHeaders,
        });
      } else {
        console.log(" Refresh failed → redirect to login");
        redirect("/login.html");
      }
    }
console.log("API RESPONSE STATUS:", response);
  if (!response.ok) {
  const errorText = await response.text();
  let errorData;

  try {
    errorData = JSON.parse(errorText);
  } catch {
    errorData = errorText;
  }

  console.error("..BACKEND ERROR:", errorData);

  return {
    status: "failure",
    message: errorData?.message || errorData || `HTTP ${response.status}`,
    httpStatus: response.status,
  };
}


    const contentType = response.headers.get("Content-Type");

    let responseData;
    if (contentType?.includes("application/json")) {
      responseData = await response.json();
    } else if (
      contentType?.startsWith("image/") ||
      contentType?.includes("application/octet-stream") ||
      contentType === "video/mp4"
    ) {
      responseData = await response.blob();
    } else {
      responseData = await response.text();
    }

    revalidateTags.forEach((tag) => revalidateTag(tag));

    return responseData;
  } catch (error: any) {
    // console.error("API Request Failed:", error?.message);
    return {
      status: "failure",
      message: error?.message ?? "Unknown error occurred",
    };
  }
};

export const apiRequestV2 = async ({
  method,
  url,
  body,
  headers = { "Content-Type": "application/json" },
  cacheOptions,
  revalidateTags = [],
  nextTags = [],
  isAutorizationRequired = false,
}: ApiRequestOptions) => {
  try {
    let updatedHeaders = { ...headers };
    if (isAutorizationRequired) {
      const accessToken = await getValidAccessToken();
      updatedHeaders["Authorization"] = `Bearer ${accessToken}`;
    }
    const cookieStore = await cookies();
    const cookieHeader = cookieStore
      .getAll()
      .map((c) => `${c.name}=${c.value}`)
      .join("; ");
    updatedHeaders["Cookie"] = cookieHeader;

    let requestBody: BodyInit | undefined;
    if (body instanceof FormData) {
      requestBody = body;
      // Don't set Content-Type for FormData – the browser will set it with the correct boundary
      delete updatedHeaders["Content-Type"];
    } else if (body) {
      requestBody = JSON.stringify(body);
    }

    const requestObj = {
      method,
      headers: updatedHeaders,
      ...(body ? { body: requestBody } : {}),
      ...(cacheOptions ? { cache: cacheOptions } : {}),
      ...(nextTags.length > 0 ? { next: { tags: nextTags } } : {}),
      credentials: "include",
    };

    if (body instanceof FormData) {
      delete headers["Content-Type"];
    }

    const response = await fetch(url, requestObj);

    const statusCode = response.status;

    if (!response.ok) {
      console.log("the response is erroneous");
      console.log(response);
      if (response.statusText == "Conflict") {
        throw new Error(
          `Some conflict occurred as similar data already exists`
        );
      } else {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
    }

    const contentType = response.headers.get("Content-Type");

    let responseData;
    if (contentType?.includes("application/json")) {
      responseData = await response.json();
    } else if (
      contentType?.startsWith("image/") ||
      contentType?.includes("application/octet-stream") ||
      contentType === "video/mp4"
    ) {
      responseData = await response.blob();
    } else {
      console.log("api request");
      console.log(response);
      responseData = await response.text(); // fallback
    }

    // Revalidate any tags if provided
    revalidateTags.forEach((tag) => revalidateTag(tag));

    // Return the response data along with the status code
    return { data: responseData, statusCode };
  } catch (error) {
    console.error("Request failed", error);
    return { data: null, statusCode: 500 }; // Return an error status code
  }
};
