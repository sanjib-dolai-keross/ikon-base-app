"use server";

import { apiRequest } from "@/ikon/utils/api/baseApiRequest";

const user_invitation_service_url = `${process.env.IKON_API_BASE_URL}/platform/user-invitation`;

export const inviteUserToAccount = async (userLogin: string) => {
  console.log("inside requestForFinalSubscription");

  const reqBody = {
    userLogin: userLogin,
  };

  try {
    const url = `${user_invitation_service_url}`;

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

export const approveAccountInvitation = async (invitationId: string) => {
  console.log("inside approveAccountInvitation");

  try {
    const url = `${user_invitation_service_url}/${invitationId}/accept`;

    const response = await apiRequest({
      url: url,
      method: "PATCH",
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
export const rejectAccountInvitation = async (invitationId: string) => {
  console.log("inside rejectAccountInvitation");

  try {
    const url = `${user_invitation_service_url}/${invitationId}/reject`;

    const response = await apiRequest({
      url: url,
      method: "PATCH",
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

export const cancelAccountInvitation = async (invitationId: string) => {
  console.log("inside rejectAccountInvitation");

  try {
    const url = `${user_invitation_service_url}/${invitationId}/cancel`;

    const response = await apiRequest({
      url: url,
      method: "PATCH",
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

export const fetchPendingInvitationsForUser = async () => {
  console.log("inside fetchAllInvitationRequestsForUser ");
  try {
    const url = `${user_invitation_service_url}/request/pending`;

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

export const fetchAllInvitationRequestsForUser = async () => {
  console.log("inside fetchAllInvitationRequestsForUser ");
  try {
    const url = `${user_invitation_service_url}/request/received`;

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

export const fetchAllInvitationRequestsSentByAccount = async (
  accountId: string
) => {
  console.log("inside fetchAllInvitationRequestsSentByAccount ");
  try {
    const url = `${user_invitation_service_url}/request/account/sent`;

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
