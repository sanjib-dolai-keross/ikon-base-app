"use server";

import { cookies } from "next/headers";

import { apiRequest } from "@/ikon/utils/api/baseApiRequest";
import { getCurrentUserId } from "../../actions/auth";
import { getActiveAccountId } from "../../actions/account";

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
    const cookieStore = await cookies();
    const cookieHeader = cookieStore
      .getAll()
      .map(({ name, value }) => `${name}=${value}`)
      .join("; ");

    const params = new URLSearchParams({ accountId });
    const url = `${user_service_url}/current?${params.toString()}`;
console.log("Fetching users for account: ", url);
    const data = await apiRequest({
      method: "GET",
      url: url,
      headers: {
        Accept: "application/json",
        Cookie: cookieHeader,
      },
      isAutorizationRequired: true,
      cacheOptions: "force-cache",
      nextTags: ["userDetailsMap"],
    });

    if (!data) return {};
    return Object.fromEntries(
      data
        .filter((user: any) => user.userId)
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

// export const getAllUsersForAccount = async (accountId: string) => {
//   console.log("Fetching users for account:", accountId);

//   try {
//     const params = new URLSearchParams({ accountId });
//     let url = `${user_service_url}/all?${params.toString()}`;

//     const response = await apiRequest({
//       method: "GET",
//       url: url,
//       headers: {
//         Accept: "application/json",
//       },
//     });

//     //   if (!data) return {};

//     //   return data;
//     // } catch (error) {
//     //   console.error("Error fetching users:", error);
//     //   return {};
//     // }

//     if (response?.status == "failure") {
//       throw new Error(response.message);
//     }
//     return { status: "success", text: response };
//   } catch (error) {
//     return {
//       status: "faliure",
//       text:
//         error instanceof Error ? error.message : "An unknown error occurred",
//     };
//   }
// };
// export const getAllUsersForAccount = async (accountId: string) => {
//   console.log("inside getAllUsersForAccount");
//   const cookieStore = await cookies();
//   const cookieHeader = cookieStore
//     .getAll()
//     .map(({ name, value }) => `${name}=${value}`)
//     .join("; "); // Convert to a valid Cookie header string
//   const params = new URLSearchParams({ accountId });
//   let url = `${user_service_url}/all?${params.toString()}`;

//   try {
//     const response = await fetch(url, {
//       method: "GET",
//       headers: {
//         "Content-Type": "application/json",
//         Accept: "application/json",
//         Cookie: cookieHeader,
//       },
//       cache: "force-cache",
//       next: {
//         tags: ["userDetailsMap"],
//       },
//     });

//     if (!response.ok) {
//       throw new Error(`HTTP error! Status: ${response.status}`);
//     }

//     const data = await response.json();

//     const userDetailsMap = Object.fromEntries(
//       data
//         .filter((user) => user.userId)
//         .map((user) => [
//           user.userId,
//           {
//             ...user,
//             userThumbnail: user.userThumbnail ?? "",
//           },
//         ])
//     );

//     return userDetailsMap;
//   } catch (error) {
//     console.error("Error fetching users:", error);
//     return {};
//   }
// };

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

export const editUser = async (userData: any) => {
  console.log("inside editUser");
  const userId = userData.userId;
  try {
    let url = `${user_service_url}/${userId}`;
    const response = await apiRequest({
      method: "PUT",
      url: url,
      body: userData,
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

export const editUserProfile = async (userData: any) => {
  console.log("inside editUserProfile");
  const userId = userData.userId;
  try {
    let url = `${user_service_url}/profile`;
    const response = await apiRequest({
      method: "PUT",
      url: url,
      body: userData,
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
  // console.log("inside getUserDetailsFromUserId ");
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
// export const getUserGroupMembershipV2 = async ({
//   userId,
// }: {
//   userId: string;
// }): Promise<any> => {
//   const result = await ikonBaseApi({
//     service: "userService",
//     operation: "getUserGroupMembership",
//     arguments_: [userId],
//   });
//   return result.data;
// };

// // before microservices
// export const getAllRoleMembershipForUser = async ({
//   userId,
//   accountId,
// }: {
//   userId: string;
//   accountId: string;
// }): Promise<any> => {
//   const result = await ikonBaseApi({
//     service: "userService",
//     operation: "getAllRoleMembershipForUser",
//     arguments_: [userId, accountId],
//   });
//   return result.data;
// };

// // before microservices
// export const createUserV2 = async ({
//   userName,
//   userLogin,
//   userPassword,
//   userPhone,
//   userEmail,
//   userThumbnail,
//   userType,
//   chargeable,
//   accountId,
//   membershipMap,
//   emailSubject,
//   emailContent,
// }: {
//   userName: string;
//   userLogin: string;
//   userPassword: string;
//   userPhone: string;
//   userEmail: string;
//   userThumbnail: string | null;
//   userType: string;
//   chargeable: boolean;
//   accountId: string;
//   membershipMap: Record<string, any>;
//   emailSubject: string;
//   emailContent: any;
// }) => {
//   const result = await ikonBaseApi({
//     service: "userService",
//     operation: "createUserV2",
//     arguments_: [
//       userName,
//       userLogin,
//       userPassword,
//       userPhone,
//       userEmail,
//       userThumbnail,
//       userType,
//       chargeable,
//       accountId,
//       membershipMap,
//       emailSubject,
//       emailContent,
//     ],
//   });
//   return result.data;
// };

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
