"use server";
import { GetAccountTreeProps } from "@/ikon/utils/api/accountService/type";
import ikonBaseApi from "@/ikon/utils/api/ikonBaseApi";
import { apiRequest } from "@/ikon/utils/api/baseApiRequest";
import { getCurrentUserId } from "@/ikon/utils/actions/auth";
import { getActiveAccountId } from "@/ikon/utils/actions/account";
import { loginLocal } from "../loginService";

// const review_service_url = `${process.env.IKON_API_BASE_URL}/platform`;
const review_service_url = `${process.env.IKON_API_BASE_URL}/review`;


// const getLocalAccessToken = async () => {
//   let tokenReq = await loginLocal();
//   if (tokenReq?.status == "success") {
//     return `Bearer ${tokenReq.text.accessToken}`;
//   }
// };

export const addReviewQuestions = async (questionData: {}) => {
  console.log("inside addReviewQusetions ");
  try {
    // const token = await getLocalAccessToken();

    let url = `${review_service_url}/question`;
    const response = await apiRequest({
      method: "POST",
      url: url,
      body: questionData,
      // headers: {
      //   Authorization: token,
      //   "Content-Type": "application/json",
      // },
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

export const getAllReviewQuestions = async () => {
  console.log("inside getAllReviewQusetions ");
  // const token = await getLocalAccessToken();

  try {
    let url = `${review_service_url}/question/all`;
    const response = await apiRequest({
      method: "GET",
      url: url,
      // headers: {
      //   Authorization: token,
      // },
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

export const addReview = async (reviewData: []) => {
  console.log("inside addReview ");
  // const token = await getLocalAccessToken();
  try {
    let url = `${review_service_url}/add`;
    const response = await apiRequest({
      method: "POST",
      url: url,
      body: reviewData,
      // headers: {
      //   Authorization: token,
      //   "Content-Type": "application/json",
      // },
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

export const getAllReviewsForUsers = async (userId: string) => {
  console.log("inside addReview ");
  try {
    let url = `${review_service_url}/application-feedback/user/${userId}`;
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

export const getAllReviews = async () => {
  console.log("inside addReview ");
  try {
    let url = `${review_service_url}/application-feedback/all`;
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

export const getAverageAndTotalRating = async () => {
  console.log("inside getAverageAndTotalRating ");
  // const token = await getLocalAccessToken();
  try {
    let url = `${review_service_url}/application-feedback/average`;
    const response = await apiRequest({
      method: "GET",
      url: url,
      // headers: {
      //   Authorization: token,
      // },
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

export const getAllReviewForCategory = async (category: string) => {
  console.log("inside getAllReviewForCategory ");
  // const token = await getLocalAccessToken();
  try {
    let url = `${review_service_url}/application-feedback/category/${category}`;
    const response = await apiRequest({
      method: "GET",
      url: url,
      // headers: {
      //   Authorization: token,
      // },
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

export const getAllReviewForAccountAndCategory = async (
  category: string,
  accountId: string
) => {
  console.log("inside getAllReviewForCategory ");
  // const token = await getLocalAccessToken();
  const params = new URLSearchParams({
    category: category,
    accountId: accountId,
  });
  try {
    let url = `${review_service_url}/application-feedback/rating/account-wise?${params.toString()}`;
    const response = await apiRequest({
      method: "GET",
      url: url,
      // headers: {
      //   Authorization: token,
      // },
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

export const getAllReviewForUserAndAccountAndCategory = async (
  category: string,
  accountId: string,
  userId: string
) => {
  console.log("inside getAllReviewForCategory ");
  // const token = await getLocalAccessToken();
  const params = new URLSearchParams({
    category: category,
    accountId: accountId,
    userId: userId,
  });
  try {
    let url = `${review_service_url}/application-feedback/rating/user-wise?${params.toString()}`;
    const response = await apiRequest({
      method: "GET",
      url: url,
      // headers: {
      //   Authorization: token,
      // },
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

export const getAllCategories = async () => {
  console.log("inside addReview ");
  try {
    // const token = await getLocalAccessToken();

    let url = `${review_service_url}/application-feedback/categories`;
    const response = await apiRequest({
      method: "GET",
      url: url,
      // headers: {
      //   Authorization: token,
      // },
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

// export const getAllReviews = async (): Promise<Record<string, string>> => {
//   const result = await ikonBaseApi({
//     service: "applicationReviewService",
//     operation: "getAllReviews",
//     arguments_: [],
//   });
//   return result.data;
// };
