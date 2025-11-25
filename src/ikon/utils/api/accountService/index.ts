"use server";
import { GetAccountTreeProps } from "@/ikon/utils/api/accountService/type";
import ikonBaseApi from "@/ikon/utils/api/ikonBaseApi";
import { apiRequest } from "@/ikon/utils/api/baseApiRequest";
import { getCurrentUserId } from "@/ikon/utils/actions/auth";
import { getActiveAccountId } from "@/ikon/utils/actions/account";

const account_service_url = `${process.env.IKON_API_BASE_URL}/platform`;

export const getAccountThemeConfiguration = async () => {
  console.log("inside getAccountThemeConfiguration ");
  try {
    let url = `${account_service_url}/account/configuration`;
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

export const setAccountThemeConfiguration = async (themeData: {}) => {
  console.log("inside setAccountThemeConfiguration ");
  try {
    let url = `${account_service_url}/account/configuration`;
    const userId = await getCurrentUserId();
    const accountId = await getActiveAccountId();
    const reqBody = {
      accountId: accountId,
      accountConfiguration: JSON.stringify(themeData),
      activeAccountId: accountId,
      currentuserId: userId,
    };
    const response = await apiRequest({
      method: "PATCH",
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

export const getAllAccounts = async () => {
  console.log("inside getAllAccounts");

  try {
    let url = `${account_service_url}/account/all`;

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
    return { status: "faliure", text: error.message };
  }
};

export const getAccount = async (accountId: string) => {
  console.log("inside getAccount");

  try {
    let url = `${account_service_url}/account/${accountId}`;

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
    return { status: "faliure", text: error.message };
  }
};
export const getMyAccount = async () => {
  console.log("inside getAccount");

  try {
    let url = `${account_service_url}/account`;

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
    return { status: "faliure", text: error.message };
  }
};

export const createNewWorkspace = async (workspaceData: {
  workspaceName: string;
}) => {
  const currentUserId = await getCurrentUserId();
  const activeAccountId = await getActiveAccountId();
  let reqBody = {
    workspaceName: workspaceData.workspaceName,
    currentUserId: currentUserId,
    activeAccountId: activeAccountId,
  };
  let url = `${account_service_url}/workspace`;

  try {
    const response = await apiRequest({
      url: url,
      method: "POST",
      body: reqBody,
      isAutorizationRequired: true,
    });
    if (response?.status == "failure") {
      throw new Error(response.message);
    }
    return { status: "success", text: response };
  } catch (error) {
    return { status: "faliure", text: error.message };
  }
};

export const updateAccount = async (accountData: {
  activeAccountId: string;
  currentUserId: string;
  accountConfiguration: string;
  accountName: string;
  accountId: string;
}) => {
  console.log("inside updateAccount");

  let url = `${account_service_url}/account`;
  try {
    const response = await apiRequest({
      url: url,
      method: "PUT",
      body: accountData,
      isAutorizationRequired: true,
    });
    if (response?.status == "failure") {
      throw new Error(response.message);
    }
    return { status: "success", text: response };
  } catch (error) {
    return { status: "faliure", text: error.message };
  }
};

export const signUp = async (signupData: {}) => {
  console.log("inside create account");

  let url = `${account_service_url}/signup`;
  try {
    const response = await apiRequest({
      url: url,
      method: "POST",
      body: signupData,
      // isAutorizationRequired: true,
    });
    if (response?.status == "failure") {
      throw new Error(response.message);
    }
    return { status: "success", text: response };
  } catch (error) {
    return { status: "faliure", text: error.message };
  }
};

export const checkAccountNameAvailibility = async (accountName: string) => {
  try {
    let url = `${account_service_url}/account/available/${accountName}`;

    const response = await apiRequest({
      method: "GET",
      url: url,
    });

    if (response?.status == "failure") {
      throw new Error(response.message);
    }
    return { status: "success", text: response };
  } catch (error) {
    return { status: "faliure", text: error.message };
  }
};
export const createNewAccount = async (accountData: {}) => {
  console.log("inside create account");

  let url = `${account_service_url}/create`;
  try {
    const response = await apiRequest({
      url: url,
      method: "POST",
      body: accountData,
    });
    if (response?.status == "failure") {
      throw new Error(response.message);
    }
    return { status: "success", text: response };
  } catch (error) {
    return { status: "faliure", text: error.message };
  }
};
// before microservices

export const getAccountTree = async (): Promise<GetAccountTreeProps> => {
  // const result = await ikonBaseApi({
  //   service: "accountService",
  //   operation: "getAccountTree",
  // });
  const data = {
    ACCOUNT_ID: "b8bbe5c9-ad0d-4874-b563-275a86e4b818",
    ACCOUNT_NAME: "test",
  };
  return data;
};
// before microservices

export const checkExistingAccount = async ({
  accountName,
}: {
  accountName: string;
}): Promise<boolean> => {
  const result = await ikonBaseApi({
    service: "accountService",
    operation: "checkExistingAccount",
    arguments_: [accountName],
  });
  return result.data;
};

export const inviteAccountForSoftware = async (
  accountId: string,
  softwareId: string
) => {
  console.log("inside inviteAccountForSoftware");
  let url = `${account_service_url}/account-invitation/invite/${accountId}?softwareId=${softwareId}`;
  try {
    const response = await apiRequest({
      url: url,
      method: "POST",
      isAutorizationRequired: true,
    });
    if (response?.status == "failure") {
      throw new Error(response.message);
    }
    return { status: "success", text: response };
  } catch (error) {
    return { status: "faliure", text: error.message };
  }
};
