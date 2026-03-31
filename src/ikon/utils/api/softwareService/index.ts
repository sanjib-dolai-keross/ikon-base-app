import { apiRequest } from "@/ikon/utils/api/baseApiRequest";
import { getActiveAccountId } from "@/ikon/utils/actions//account";
import { getAccessToken, getCurrentUserId } from "@/ikon/utils/actions/auth";
import { loginLocal } from "../loginService";
// for testing locally
//const software_service_url = `http://localhost:8085/software`;
const software_service_url = `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/platform/software`; // some issue in api

// after microservices
// const getLocalAccessToken = async () => {
//   let tokenReq = await loginLocal();
//   if (tokenReq?.status == "success") {
//     return `Bearer ${tokenReq.text.accessToken}`;
//   }
// };

export const createSoftware = async (softwareData?: any) => {
  console.log("inside create software ");
  let reqBody = {};
  if (softwareData) {
    reqBody = softwareData;
  }
  console.log("reqBody--", reqBody);
  let url = `${software_service_url}`;
  console.log(" create software url-------", url);
  try {
    const response = await apiRequest({
      url: url,
      method: "POST",
      body: reqBody,
      isAutorizationRequired: true,
    });
    console.log("create software response", response);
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

export const getAllSoftwares = async () => {
  console.log("inside get All Softwares");

  let url = `${software_service_url}/all`;

  try {
    const response = await apiRequest({
      method: "GET",
      url: url,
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

export const getSoftwareDetailsFromSoftwareId = async (softwareId: string) => {


  let url = `${software_service_url}/${softwareId}`;
  console.log("inside get Software by id...................",url);
  try {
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

export const editSoftware = async (softwareData?: any) => {
  let reqBody = {
    softwareId: "3c4d3392-9d0c-430a-8ca7-e3c5e482fea9",
    softwareName: "test_updated",
    softwareDescription: "test software",
    softwareVersion: "1",
    softwareDeveloper: "369c47ed-85c7-4097-b880-c6d666a850d8",
    softwareManager: "369c47ed-85c7-4097-b880-c6d666a850d8",
    softwareAccessibility: "PUBLIC",
    softwareStatus: "UNDER_DEVELOPMENT",
  };
  if (softwareData) {
    reqBody = softwareData;
  }
  try {
    let url = `${software_service_url}/${reqBody.softwareId}`;

    const response = await apiRequest({
      method: "PUT",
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

export const editSoftwareAccessibility = async (
  softwareId: string,
  accessSpecification: string
) => {
  const queryParams = new URLSearchParams({
    softwareId: softwareId,
    accessSpecification: accessSpecification,
  });

  try {
    let url = `${software_service_url}/edit-accessibility?${queryParams.toString()}`;

    const response = await apiRequest({
      method: "PUT",
      url: url,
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

export const activateSoftware = async (softwareId: string) => {
  console.log("inside activate user");
  let url = `${software_service_url}/${softwareId}/activate`;
  console.log(" activate url", url);
  try {
    const response = await apiRequest({
      method: "PUT",
      url: url,
      isAutorizationRequired: true,
    });
    console.log("activate response....", response);
    if (response?.status == "failure") {
      throw new Error(response.message);
    }
    return { status: "success", text: response };
  } catch (error) {
    console.error("Activate Software Error:", error);
    return {
      status: "failure",
      text:
        error instanceof Error ? error.message : "An unknown error occurred",
    };
  }
};

export const deactivateSoftware = async (softwareId: string) => {
  console.log("inside deactivate user");
  let url = `${software_service_url}/${softwareId}/deactivate`;

  try {
    const response = await apiRequest({
      method: "PUT",
      url: url,
      isAutorizationRequired: true,
    });
    if (response?.status == "failure") {
      throw new Error(response.message);
    }
    console.log("deactivate response", response);
    return { status: "success", text: response };
  } catch (error) {
    return {
      status: "faliure",
      text:
        error instanceof Error ? error.message : "An unknown error occurred",
    };
  }
};

export const getAvailableSoftwaresForAccount = async (accountId?: string) => {
  console.log("inside get All Softwares for account");
  // let url = `${software_service_url}/accessible/account`;
  let url = `${process.env.IKON_API_BASE_URL}/platform/software/accessible/account`;
  // const token = await getLocalAccessToken();

  try {
    const response = await apiRequest({
      method: "GET",
      url: url,
      // headers: {
      //   Authorization: token,
      //   "Content-Type": "application/json",
      // },
      isAutorizationRequired: true,
      nextTags: ["accessibleSoftwareForUser"],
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

export const getMySoftwares = async (accountId: string) => {
  console.log("inside getMySoftwares");

  const queryParams = new URLSearchParams({
    accountId: accountId,
  });
  let url = `${software_service_url}/my?${queryParams.toString()}`;

  try {
    const response = await apiRequest({
      method: "GET",
      url: url,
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

export const mapSoftwareName = async (
  softwareName: string,
  version: string
) => {
  console.log("inside mapSoftwareName");

  const queryParams = new URLSearchParams({
    softwareName: softwareName,
    version: version,
  });
  let url = `${software_service_url}/map-name?${queryParams.toString()}`;

  try {
    const response = await apiRequest({
      method: "GET",
      url: url,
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

export const getSoftwareById = async (softwareId: string) => {
  console.log("inside getSoftwareById");
  let url = `${software_service_url}/${softwareId}`;

  try {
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

// export const getAccessibleSoftwareForUser = async () => {
//   console.log("inside getAccessibleSoftwareForUser");
//   const userId = await getCurrentUserId();
//   const accountId = await getActiveAccountId();
//   const queryParams = new URLSearchParams({
//     accountId: accountId,
//   });
//   let url = `${software_service_url}/accessible/user`;

//   try {
//     const response = await apiRequest({
//       method: "GET",
//       url: url,
//       isAutorizationRequired: true,
//     });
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

export const getAccessibleSoftwareForUser = async () => {
  console.log("inside getAccessibleSoftwareForUser");
  const userId = await getCurrentUserId();
  const accountId = await getActiveAccountId();
  const queryParams = new URLSearchParams({
    accountId: accountId,
  });

  let url = `${software_service_url}/accessible/user`;

  try {
    const response = await apiRequest({
      method: "GET",
      url: url,
      isAutorizationRequired: true,
    });
    if (response?.status == "failure") {
      throw new Error(response.message);
    }
    console.log("getAccessibleSoftwareForUser response", response);
    return { status: "success", text: response };
  } catch (error) {
    return {
      status: "faliure",
      text:
        error instanceof Error ? error.message : "An unknown error occurred",
    };
  }
};

export const updateAccessibleSoftwareForUser = async (softwareData) => {
  console.log("inside updateAccessibleSoftwareForUser");

  let url = `${process.env.IKON_API_BASE_URL}/platform/software/accessible/user`;

  try {
    const response = await apiRequest({
      method: "POST",
      url: url,
      body: softwareData,
      isAutorizationRequired: true,
      revalidateTags: ["accessibleSoftwareForUser"],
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

export const requestSoftware = async (softwareData?: any) => {
  console.log("inside request software ");
  let reqBody = {};
  if (softwareData) {
    reqBody = softwareData;
  }

  let url = `${software_service_url}/request`;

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
    return {
      status: "faliure",
      text:
        error instanceof Error ? error.message : "An unknown error occurred",
    };
  }
};

export const getAllPendingAppRequestsForClientAdmin = async () => {
  console.log("inside getAllPendingAppRequests");

  let url = `${software_service_url}/request/pending/client-admin`;

  try {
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

export const approveSoftwareRequestByClientAdmin = async (
  requestId: string
) => {
  // repoName: string, displayName:string
  // const reqBody={repoName:repoName,
  //   displayName:displayName}

  let url = `${software_service_url}/request/${requestId}/approve/client-admin`;

  try {
    const response = await apiRequest({
      url: url,
      method: "POST",
      // body: reqBody,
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

export const rejectSoftwareRequestByClientAdmin = async (requestId: string) => {
  // repoName: string, displayName:string
  // const reqBody={repoName:repoName,
  //   displayName:displayName}

  let url = `${software_service_url}/request/${requestId}/reject/client-admin`;

  try {
    const response = await apiRequest({
      url: url,
      method: "POST",
      // body: reqBody,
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

export const getAllPendingAppRequestsForPlatformOwner = async () => {
  console.log("inside getAllPendingAppRequests");

  let url = `${software_service_url}/request/pending/platform-owner`;

  try {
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

export const approveSoftwareRequestByPlatformOwner = async (
  requestId: string,
  repoName: string,
  displayName: string
) => {
  const reqBody = { repoName: repoName, displayName: displayName };

  let url = `${software_service_url}/request/${requestId}/approve/platform-owner`;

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
    return {
      status: "faliure",
      text:
        error instanceof Error ? error.message : "An unknown error occurred",
    };
  }
};

export const rejectSoftwareRequestByPlatformOwner = async (
  requestId: string
) => {
  const reqBody = { repoName: "repoName", displayName: "displayName" };

  let url = `${software_service_url}/request/${requestId}/reject/platform-owner`;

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
    return {
      status: "faliure",
      text:
        error instanceof Error ? error.message : "An unknown error occurred",
    };
  }
};
