"use server";
import { apiRequest } from "@/ikon/utils/api/baseApiRequest";
import { getCurrentUserId } from "@/ikon/utils/actions/auth";
import { getActiveAccountId } from "@/ikon/utils/actions/account";
import { cookies } from "next/headers";
import { sub } from "date-fns";

const software_request_service_url = `${process.env.IKON_API_BASE_URL}/platform/software-subscription-request`;
const software_subscription_service_url = `${process.env.IKON_API_BASE_URL}/platform/software-subscription`;

// not tested
export const requestForTrial = async (softwareId: string) => {
  console.log("inside requestForTrial");

  try {
    const url = `${software_request_service_url}/trial/${softwareId}`;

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
    return {
      status: "faliure",
      text:
        error instanceof Error ? error.message : "An unknown error occurred",
    };
  }
};

export const requestForExpiryExtension = async (softwareId: string) => {
  console.log("inside requestForExpiryExtension");
  const userId = await getCurrentUserId();
  const accountId = await getActiveAccountId();
  const reqBody = {
    userId: userId != "" ? userId : "1158b327-20e2-42ee-a594-89f923c73d72",
    suggestedDate: new Date().toISOString().split("T")[0],
    accountId:
      accountId != "" ? accountId : "b8bbe5c9-ad0d-4874-b563-275a86e4b818",
  };

  try {
    const url = `${software_request_service_url}/extend-expiry/${softwareId}`;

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

export const cancelRequest = async (requestId: string) => {
  console.log("inside cancelRequest");
  const userId = await getCurrentUserId();
  const queryParams = new URLSearchParams({
    requestId: requestId,
    userId: userId,
  });

  try {
    const url = `${software_request_service_url}/cancelRequest?${queryParams.toString()}`;

    const response = await apiRequest({
      url: url,
      method: "POST",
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

export const getAllPendingRequestsForSoftwareOwner = async () => {
  console.log("inside getAllPendingRequestsForSoftwareOwner");
  const accountId = await getActiveAccountId();
  const queryParams = new URLSearchParams({
    accountId: accountId,
  });
  try {
    const cookieStore = await cookies();
    const cookieHeader = cookieStore
      .getAll()
      .map(({ name, value }) => `${name}=${value}`)
      .join("; ");
    const url = `${software_request_service_url}/pending/software-owner`;

    const response = await apiRequest({
      url: url,
      method: "GET",
      cacheOptions: "force-cache",
      headers: {
        Accept: "application/json",
        Cookie: cookieHeader,
      },
      nextTags: ["getAllPendingRequestsForSoftwareOwner"],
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

export const getAllPendingRequestsForPlatformOwner = async () => {
  console.log("inside getAllPendingRequestsForPlatformOwner");

  try {
    const cookieStore = await cookies();
    const cookieHeader = cookieStore
      .getAll()
      .map(({ name, value }) => `${name}=${value}`)
      .join("; ");
    const url = `${software_request_service_url}/pending/platform-owner`;

    const response = await apiRequest({
      url: url,
      method: "GET",
      cacheOptions: "force-cache",
      headers: {
        Accept: "application/json",
        Cookie: cookieHeader,
      },
      isAutorizationRequired: true,
      nextTags: ["getAllPendingRequestsForPlatformOwner"],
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

export const approvalFromPlatformOwner = async (requestId: string) => {
  const userId = await getCurrentUserId();
  const queryParams = new URLSearchParams({
    requestId: requestId,
    userId: userId ? userId : "1158b327-20e2-42ee-a594-89f923c73d72",
  });
  try {
    const url = `${software_request_service_url}/approve/${requestId}/platform-owner`;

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
    return {
      status: "faliure",
      text:
        error instanceof Error ? error.message : "An unknown error occurred",
    };
  }
};

export const rejectRequestByPlatformOwner = async (requestId: string) => {
  try {
    const url = `${software_request_service_url}/reject/${requestId}/platform-owner`;

    const response = await apiRequest({
      url: url,
      method: "POST",
      // body: reqBody,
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

export const approvalFromClientAdminForTrial = async (requestId: string) => {
  const userId = await getCurrentUserId();
  const queryParams = new URLSearchParams({
    requestId: requestId,
  });
  try {
    const url = `${software_request_service_url}/approve/trial/${requestId}/client-admin`;

    const response = await apiRequest({
      url: url,
      method: "POST",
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

export const approvalFromClientAdminForSubscription = async (
  requestId: string
) => {
  try {
    const reqBody = {
      requestedDate: null,
    };
    const url = `${software_request_service_url}/approve/subscription/${requestId}/client-admin`;

    const response = await apiRequest({
      url: url,
      method: "PUT",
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

export const approvalFromClientAdminForExpiryExtension = async (
  requestId: string
) => {
  const userId = await getCurrentUserId();
  const queryParams = new URLSearchParams({
    requestId: requestId,
    userId: userId ? userId : "1158b327-20e2-42ee-a594-89f923c73d72",
    requestedDate: "",
  });
  try {
    const url = `${software_request_service_url}/approvalFromClientAdminForExpiryExtension?${queryParams.toString()}`;

    const response = await apiRequest({
      url: url,
      method: "PUT",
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

export const approvalFromSoftwareOwnerForTrial = async (requestId: string) => {
  const userId = await getCurrentUserId();
  const queryParams = new URLSearchParams({
    requestId: requestId,
    userId: userId ? userId : "1158b327-20e2-42ee-a594-89f923c73d72",
  });
  try {
    const url = `${software_request_service_url}/approvalFromSoftwareOwnerForTrial?${queryParams.toString()}`;

    const response = await apiRequest({
      url: url,
      method: "PUT",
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

export const approvalFromSoftwareOwnerForSubscription = async (
  requestId: string
) => {
  const userId = await getCurrentUserId();
  const queryParams = new URLSearchParams({
    requestId: requestId,
    userId: userId ? userId : "1158b327-20e2-42ee-a594-89f923c73d72",
    requestedDate: "",
  });
  try {
    const url = `${software_request_service_url}/approvalFromSoftwareOwnerForSubscription?${queryParams.toString()}`;

    const response = await apiRequest({
      url: url,
      method: "PUT",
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

export const approvalFromSoftwareOwnerForExpiryExtension = async (
  requestId: string
) => {
  const userId = await getCurrentUserId();
  const queryParams = new URLSearchParams({
    requestId: requestId,
    userId: userId ? userId : "1158b327-20e2-42ee-a594-89f923c73d72",
    requestedDate: "",
  });
  try {
    const url = `${software_request_service_url}/approvalFromSoftwareOwnerForExpiryExtension?${queryParams.toString()}`;

    const response = await apiRequest({
      url: url,
      method: "PUT",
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

export const approvalFromSoftwareManagerForExpiryExtension = async (
  requestId: string
) => {
  const userId = await getCurrentUserId();
  const queryParams = new URLSearchParams({
    requestId: requestId,
    userId: userId ? userId : "1158b327-20e2-42ee-a594-89f923c73d72",
    requestedDate: "",
  });
  try {
    const url = `${software_request_service_url}/approvalFromSoftwareManagerForExpiryExtension?${queryParams.toString()}`;

    const response = await apiRequest({
      url: url,
      method: "PUT",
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

export const rejectRequestBySoftwareOwner = async (requestId: string) => {
  const userId = await getCurrentUserId();
  const queryParams = new URLSearchParams({
    requestId: requestId,
    userId: userId ? userId : "1158b327-20e2-42ee-a594-89f923c73d72",
  });

  try {
    const url = `${software_request_service_url}/rejectRequestBySoftwareOwner?${queryParams.toString()}`;

    const response = await apiRequest({
      url: url,
      method: "PUT",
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

export const rejectRequestBySoftwareManager = async (requestId: string) => {
  const userId = await getCurrentUserId();
  const queryParams = new URLSearchParams({
    requestId: requestId,
    userId: userId ? userId : "1158b327-20e2-42ee-a594-89f923c73d72",
  });

  try {
    const url = `${software_request_service_url}/rejectRequestBySoftwareManager?${queryParams.toString()}`;

    const response = await apiRequest({
      url: url,
      method: "PUT",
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

export const approvalFromSoftwareManagerForSubscription = async (
  requestId: string
) => {
  const userId = await getCurrentUserId();
  const queryParams = new URLSearchParams({
    requestId: requestId,
    userId: userId ? userId : "1158b327-20e2-42ee-a594-89f923c73d72",
    requestedDate: "",
  });
  try {
    const url = `${software_request_service_url}/approvalFromSoftwareManagerForSubscription?${queryParams.toString()}`;

    const response = await apiRequest({
      url: url,
      method: "PUT",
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

// tested
export const requestForFinalSubscription = async (softwareId: string) => {
  console.log("inside requestForFinalSubscription");

  const reqBody = {
    suggestedDate: null,
    accountId: await getActiveAccountId(),
    userId: await getCurrentUserId(),
  };
  console.log("reqBody--", reqBody);
  try {
    const url = `${software_request_service_url}/subscription/${softwareId}`;
    console.log("url--", url);
    const response = await apiRequest({
      url: url,
      method: "POST",
      body: reqBody,
      isAutorizationRequired: true,
    });
    console.log("response from requestForFinalSubscription", response);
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
export const unsubscribeSoftware = async (softwareId: string) => {
  console.log("inside unsubscribeSoftware");

  try {
    const url = `${software_subscription_service_url}/${softwareId}/unsubscribe`;
    console.log(" unsubscribe url-------", url);
    const response = await apiRequest({
      url: url,
      method: "POST",

      isAutorizationRequired: true,
    });
    console.log("response from unsubscribeSoftware", response);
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

export const getAllPendingRequestsForClientAdmin = async () => {
  console.log("inside getAllPendingRequestsForClientAdmin --");
  const accountId = await getActiveAccountId();
  const queryParams = new URLSearchParams({
    accountId: accountId,
  });

  try {
    const cookieStore = await cookies();
    const cookieHeader = cookieStore
      .getAll()
      .map(({ name, value }) => `${name}=${value}`)
      .join("; ");
    const url = `${software_request_service_url}/pending/client-admin`;

    const response = await apiRequest({
      url: url,
      method: "GET",
      cacheOptions: "force-cache",
      // headers: {
      //   Accept: "application/json",
      //   Cookie: cookieHeader,
      // },
      isAutorizationRequired: true,
      nextTags: ["allPendingRequestsForClientAdmin"],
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

export const rejectRequestByClientAdmin = async (requestId: string) => {
  try {
    const url = `${software_request_service_url}/reject/${requestId}/client-admin`;

    const response = await apiRequest({
      url: url,
      method: "PUT",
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

export const getAllPendingRequestsForSoftwareManager = async () => {
  console.log("inside getAllPendingRequestsForSoftwareManager");
  const accountId = await getActiveAccountId();
  const queryParams = new URLSearchParams({
    accountId: accountId,
  });

  try {
    const cookieStore = await cookies();
    const cookieHeader = cookieStore
      .getAll()
      .map(({ name, value }) => `${name}=${value}`)
      .join("; ");
    const url = `${software_request_service_url}/pending/software-manager`;

    const response = await apiRequest({
      url: url,
      method: "GET",
      cacheOptions: "force-cache",
      headers: {
        Accept: "application/json",
        Cookie: cookieHeader,
      },
      nextTags: ["allPendingRequestsForSoftwareManager"],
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
