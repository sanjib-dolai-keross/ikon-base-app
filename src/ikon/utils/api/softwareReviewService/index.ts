"use server";
import { GetAccountTreeProps } from "@/ikon/utils/api/accountService/type";
import ikonBaseApi from "@/ikon/utils/api/ikonBaseApi";
import { apiRequest } from "@/ikon/utils/api/baseApiRequest";
import { getCurrentUserId } from "@/ikon/utils/actions/auth";
import { getActiveAccountId } from "@/ikon/utils/actions/account";
import { loginLocal } from "../loginService";

const review_service_url = `${process.env.IKON_API_BASE_URL}/platform`;
// const review_service_url = `http://localhost:8087/review`;

// const getLocalAccessToken = async () => {
//   let tokenReq = await loginLocal();
//   if (tokenReq?.status == "success") {
//     return `Bearer ${tokenReq.text.accessToken}`;
//   }
// };

export const getAllReviewsForSoftware = async (softwareId: string) => {
  console.log("inside addReview ");
  // const token = await getLocalAccessToken();

  try {
    let url = `${review_service_url}/software/${softwareId}`;
    const response = await apiRequest({
      method: "GET",
      url: url,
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
export const addReviewForSoftware = async (reviewData: {}) => {
  console.log("inside addReview ");
  // const token = await getLocalAccessToken();
  try {
    let url = `${review_service_url}/software`;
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

export const getAverageAndTotalRatingForSoftware = async (
  softwareId: string
) => {
  console.log("inside getAverageAndTotalRating ");
  // const token = await getLocalAccessToken();
  try {
    let url = `${review_service_url}/software/average/${softwareId}`;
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

export const updateSoftwareReviewFeedbackByUser = async ({
  reviewId,
  newType,
}: {
  reviewId: string;
  newType: "LIKE" | "DISLIKE";
}) => {
  console.log("inside updateSoftwareReviewFeedbackByUser ");
  // const token = await getLocalAccessToken();
  try {
    let url = `${review_service_url}/software/feedback`;
    const response = await apiRequest({
      method: "PATCH",
      url: url,
    
      body: { reviewId, newType },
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
