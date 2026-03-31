import { apiRequest } from "./baseApiRequest";

export async function getUserById(userId: string) {
    const url = `${process.env.IKON_API_BASE_URL}/platform/user/${userId}`;
  try{
    const response = await apiRequest({
      method: "GET",
      url: url,
      isAutorizationRequired: true,
    });
    if (response?.status == "failure") {
      throw new Error(response.message);
    }
     return response;
  }catch (error) {
    return {
      status: "faliure",
      text:
        error instanceof Error ? error.message : "An unknown error occurred",
    };
  }
  
}
