"use server";

import { apiRequest } from "@/ikon/utils/api/baseApiRequest";
import { getCurrentUserId } from "../../actions/auth";
import { getActiveAccountId } from "../../actions/account";
import ikonBaseApi from "../ikonBaseApi";

const user_service_url = `${process.env.IKON_API_BASE_URL}/platform/user`;

export const getMemberAccountsForUser = async () => {
  console.log("inside getMemberAccountsForUser ");
  try {
    let url = `${user_service_url}/account-membership`;
    const response = await apiRequest({
      method: "GET",
      url: url,
      isAutorizationRequired: true,
    });
    if (response?.status == "failure") {
      throw new Error(response.message);
    }

    return { status: "success", text: response };
  } catch (error) {
    return {
      status: "faliure",
      text:
        error instanceof Error ? error.message : "An unknown error occurred",
    };
  }
};

export const getUserThemeConfiguration = async () => {
  console.log("inside getUserThemeConfiguration ");
  try {
    let url = `${user_service_url}/configuration`;
    const response = await apiRequest({
      method: "GET",
      url: url,
      isAutorizationRequired: true,
    });
    if (response?.status == "failure") {
      throw new Error(response.message);
    }

    return { status: "success", text: response };
  } catch (error) {
    return {
      status: "faliure",
      text:
        error instanceof Error ? error.message : "An unknown error occurred",
    };
  }
};

export const setUserThemeConfiguration = async (themeData: {}) => {
  console.log("inside getUserThemeConfiguration ");
  try {
    let url = `${user_service_url}/configuration`;
    const userId = await getCurrentUserId();
    const accountId = await getActiveAccountId();
    const reqBody = {
      userConfiguration: JSON.stringify(themeData),
      activeAccountId: accountId,
      currentuserId: userId,
    };
    const response = await apiRequest({
      method: "POST",
      url: url,
      body: reqBody,
      isAutorizationRequired: true,
    });
    if (response?.status == "failure") {
      throw new Error(response.message);
    }

    return { status: "success", text: response };
  } catch (error) {
    return {
      status: "faliure",
      text:
        error instanceof Error ? error.message : "An unknown error occurred",
    };
  }
};

// after microservices

export const deactivateUser = async ({ userId }: { userId: string }) => {
  console.log("inside deactivate user");

  let url = `${user_service_url}/${userId}/deactivate`;

  try {
    const response = await apiRequest({
      method: "PATCH",
      url: url,
      revalidateTags: ["userDetailsMap"],
      isAutorizationRequired: true,
    });
    if (response?.status == "failure") {
      throw new Error(response.message);
    }
    return { status: "success", text: response };
  } catch (error) {
    return {
      status: "faliure",
      text:
        error instanceof Error ? error.message : "An unknown error occurred",
    };
  }
};

// after microservices

export const activateUser = async ({ userId }: { userId: string }) => {
  console.log("inside activate user");
  let url = `${user_service_url}/${userId}/activate`;

  try {
    const response = await apiRequest({
      method: "PATCH",
      url: url,
      revalidateTags: ["userDetailsMap"],
      isAutorizationRequired: true,
    });
    if (response?.status == "failure") {
      throw new Error(response.message);
    }
    return { status: "success", text: response };
  } catch (error) {
    return {
      status: "faliure",
      text:
        error instanceof Error ? error.message : "An unknown error occurred",
    };
  }
};

// after microservices
export const getAllUsersForAccount = async (accountId: string) => {
  try {
    const params = new URLSearchParams({ accountId });
    const url = `${user_service_url}/current?${params.toString()}`;
    console.log("Fetching users for account: ", url);

    const response = await apiRequest({
      method: "GET",
      url: url,
      headers: {
        Accept: "application/json",
      },
      isAutorizationRequired: true,
      cacheOptions: "force-cache",
      nextTags: ["userDetailsMap"],
    });

    // ---------- FIX HERE: handle redirects safely ----------
    if (response?.redirected === true) {
      return response; // allow next.js redirect to continue
    }

    // ---------- Handle API wrapper failure ----------
    if (response?.status === "failure") {
      throw new Error(response.message);
    }

    // ---------- Normalize array ----------
    const data: any[] = Array.isArray(response)
      ? response
      : Array.isArray(response?.text)
      ? response.text
      : [];

    if (!data.length) return {};

    return Object.fromEntries(
      data
        .filter((user: any) => user?.userId)
        .map((user: any) => [
          user.userId,
          { ...user, userThumbnail: user.userThumbnail ?? "" },
        ])
    );
  } catch (error) {
    console.error("Error fetching users:", error);
    return {};
  }
};



// after microservices
export const saveUser = async (userData: any) => {
  console.log("inside create user");

  if (!userData?.active) {
    userData.active = true;
  }
  if (!userData?.userType) {
    userData.userType = "Human";
  }
  let url = `${user_service_url}`;
  try {
    const response = await apiRequest({
      url: url,
      method: "POST",
      body: userData,
      isAutorizationRequired: true,
    });
    console.log("response from create user api call", response);
    if (response?.status == "failure") {
      throw new Error(response.message);
    }
    return { status: "success", text: response };
  } catch (error) {
    return {
      status: "faliure",
      text:
        error instanceof Error ? error.message : "An unknown error occurred",
    };
  }
};

// after microservices

export const editUser = async (userId: string, userData: any) => {
  console.log("inside editUser");
  
  try { 
    let url = `${user_service_url}/${userId}`;
    const response = await apiRequest({
      method: "PUT",
      url: url,
      body: userData,
      isAutorizationRequired: true,
    });
    console.log("response from edit user api call", response);
    if (response?.status == "failure") {
      throw new Error(response.message);
    }
    return { status: "success", text: response };
  } catch (error) {
    return {
      status: "faliure",
      text:
        error instanceof Error ? error.message : "An unknown error occurred",
    };
  }
};

export const editUserProfile = async (userData: any) => {
  try {
    const url = `${user_service_url}/profile`;

    const response = await apiRequest({
      method: "PUT",
      url,
      body: userData,
      isAutorizationRequired: true,
    });

    // backend error (Spring)
    if (response?.ikonErrorCode || response?.status >= 400) {
      return {
        status: "failure",
        message: response?.message || "Unknown backend error",
      };
    }

    // API wrapper error
    if (response?.status === "failure") {
      return {
        status: "failure",
        message: response.message,
      };
    }

    return { status: "success", text: response };

  } catch (error: any) {
    return {
      status: "failure",
      message: error?.message || "Request failed",
    };
  }
};


// after microservices

export const getUserDetailsFromUserId = async (userId: string) => {
  console.log("inside getUserDetailsFromUserId ");
  try {
    let url = `${user_service_url}/${userId}`;
    const response = await apiRequest({
      method: "GET",
      url: url,
      isAutorizationRequired: true,
    });
    if (response?.status == "failure") {
      throw new Error(response.message);
    }

    return { status: "success", text: response };
  } catch (error) {
    return {
      status: "faliure",
      text:
        error instanceof Error ? error.message : "An unknown error occurred",
    };
  }
};

// depricated api call
export const getUsersFromLogin = async (userLogins: string[]) => {
  const queryParams = new URLSearchParams();
  userLogins.forEach((login) => queryParams.append("logins", login));
  try {
    let url = `${user_service_url}/login/${queryParams.toString()}`;
    const response = await apiRequest({
      method: "GET",
      url: url,
      isAutorizationRequired: true,
    });
    if (response?.status == "failure") {
      throw new Error(response.message);
    }

    return { status: "success", text: response };
  } catch (error) {
    return {
      status: "faliure",
      text:
        error instanceof Error ? error.message : "An unknown error occurred",
    };
  }
};

////////////////---------------------------------------------------  before microservices----------------------------------------////////////

// before microservices
export const postSignupRequest = async ({
  userDetails,
}: {
  userDetails: Record<string, string>[];
}) => {
  await ikonBaseApi({
    service: "userService",
    operation: "postSignupRequest",
    arguments_: [userDetails],
  });
};

// before microservices
export const checkExistingUser = async ({
  userLogin,
}: {
  userLogin: string;
}): Promise<boolean> => {
  const result = await ikonBaseApi({
    service: "userService",
    operation: "checkExistingUser",
    arguments_: [userLogin],
  });
  return result.data;
};
