"use server";
import { apiRequest } from "@/ikon/utils/api/baseApiRequest";

const account_request_service_url = `${process.env.IKON_API_BASE_URL}/platform/account-invitation`;

export const inviteAccountForSoftware = async (
  accountId: string,
  softwareId: string
) => {
  console.log("inside requestForTrial");

  try {
    const url = `${account_request_service_url}/invite/${accountId}?softwareId=${softwareId}`;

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

export const acceptInvitationRequestForSoftware = async (
  requestId: string,
  secretKey: string
) => {
  console.log("inside acceptInvitationRequestForSoftware");

  try {
    const url = `${account_request_service_url}/${requestId}/accept`;
    const reqBody = {
      secretKey: secretKey,
    };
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

export const rejectInvitationRequestForSoftware = async (requestId: string) => {
  console.log("inside rejectInvitationRequestForSoftware");

  try {
    const url = `${account_request_service_url}/${requestId}/reject`;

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

export const cancelSentInvitationRequestForSoftware = async (
  requestId: string
) => {
  console.log("inside cancelSentInvitationRequestForSoftware");

  try {
    const url = `${account_request_service_url}/${requestId}/cancel`;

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

export const getAllSentSoftwareInviteRequests = async () => {
  console.log("inside getAllSentSoftwareInviteRequests");

  try {
    const url = `${account_request_service_url}/request/sent`;

    const response = await apiRequest({
      url: url,
      method: "GET",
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

export const getAllReceivedSoftwareInviteRequests = async () => {
  console.log("inside getAllReceivedSoftwareInviteRequests");

  try {
    const url = `${account_request_service_url}/request/received`;

    const response = await apiRequest({
      url: url,
      method: "GET",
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

export const getAllApprovedSoftwareInvites = async () => {
  console.log("inside getAllReceivedSoftwareInviteRequests");

  try {
    const url = `${account_request_service_url}`;

    const response = await apiRequest({
      url: url,
      method: "GET",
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

export const deactivateSoftwareInviteForAccount = async (
  invitationId: string
) => {
  console.log("inside deactivateSoftwareInviteForAccount");

  try {
    const url = `${account_request_service_url}/${invitationId}/deactivate`;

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

export const activateSoftwareInviteForAccount = async (
  invitationId: string
) => {
  console.log("inside deactivateSoftwareInviteForAccount");

  try {
    const url = `${account_request_service_url}/${invitationId}/activate`;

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

export const deleteSoftwareInviteForAccount = async (invitationId: string) => {
  console.log("inside deactivateSoftwareInviteForAccount");

  try {
    const url = `${account_request_service_url}/${invitationId}/delete`;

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
