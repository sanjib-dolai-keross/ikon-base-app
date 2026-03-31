"use server";
import { apiRequest } from "@/ikon/utils/api/baseApiRequest";

const logger_service_activity_url = `${process.env.IKON_API_BASE_URL}/platform/activity`;
const logger_service_billing_event_url = `${process.env.IKON_API_BASE_URL}/platform/billing-event`;


export const getUserActivity = async (userId: string,startTs:any,endTs:any,nextCursorTs:any,limit:number) => {
  console.log("inside get User Activity");
  // Build query params dynamically
  const params = new URLSearchParams();

  if (startTs) params.append("startTimestamp", startTs);
  if (endTs) params.append("endTimestamp", endTs);
  if (nextCursorTs) params.append("nextCursorTimestamp", nextCursorTs);
  if (limit) params.append("limit", limit.toString());

  try {
    const url = `${logger_service_activity_url}/user/${userId}?${params.toString()}`;

    const response = await apiRequest({
      url: url,
      method: "GET",
      isAutorizationRequired: true,
    });
    console.log("response from getUserActivity",response);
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

export const getAccountActivity = async (startTs:any,endTs:any,nextCursorTs:any,limit:number) => {
    console.log("inside get Account Activity");
    // Build query params dynamically
    const params = new URLSearchParams();
  
    if (startTs) params.append("startTimestamp", startTs);
    if (endTs) params.append("endTimestamp", endTs);
    if (nextCursorTs) params.append("nextCursorTimestamp", nextCursorTs);
    if (limit) params.append("limit", limit.toString());
  
    try {
      const url = `${logger_service_activity_url}/account?${params.toString()}`;
        console.log(" Activity url------------------",url);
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

  export const getAccountBillingActivity = async (startTs:any,endTs:any,nextCursorTs:any,limit:number) => {
    console.log("inside get Account Activity");
    // Build query params dynamically
    const params = new URLSearchParams();
  
    if (startTs) params.append("startTimestamp", startTs);
    if (endTs) params.append("endTimestamp", endTs);
    if (nextCursorTs) params.append("nextCursorTimestamp", nextCursorTs);
    if (limit) params.append("limit", limit.toString());
  
    try {
      const url = `${logger_service_billing_event_url}/account?${params.toString()}`;
  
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
