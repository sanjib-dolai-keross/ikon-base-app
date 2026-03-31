import { apiRequest } from "@/ikon/utils/api/baseApiRequest";

const software_subscription_service_url = `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/platform/software-subscription`;
// const software_subscription_service_url = `${BACKEND_SOFTWARE_URL}/api/software-subscription`;

export const getSubscribedSoftwaresForAllClients = async (
  accountId: string
) => {
  console.log("inside getSubscribedSoftwaresForAllClients");

  const queryParams = new URLSearchParams({
    accountId: accountId,
  });
  let url = `${software_subscription_service_url}/subscribed/all-accounts`;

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

export const getAllSubscribedSoftwaresForClient = async (accountId: string) => {
  console.log("inside getSubscribedSoftwaresForClient");

  let url = `${process.env.IKON_API_BASE_URL}/platform/software-subscription/account`
console.log("url+++++++++++++++++++:", url);
  try {
    const response = await apiRequest({
      method: "GET",
      url: url,
      isAutorizationRequired: true,
    });

    console.log("after getAllSubscribedSoftwaresForClient api call ");
    console.log(response);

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

export const getAllSubscribedClientsForSoftware = async (
  softwareId: string
) => {
  console.log("inside getAllSubscribedClientsForSoftware");

  const queryParams = new URLSearchParams({
    softwareId: softwareId,
  });
  let url = `${software_subscription_service_url}/subscribed/clients?${queryParams.toString()}`;

  try {
    const response = await apiRequest({
      method: "GET",
      url: url,
      // isAutorizationRequired: true,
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

export const getAllSoftwaresManagedByMe = async (accountId: string) => {
  console.log("inside getAllSoftwaresManagedByMe");

  const queryParams = new URLSearchParams({
    accountId: accountId,
  });

  let url = `${software_subscription_service_url}/managed?${queryParams.toString()}`;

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
