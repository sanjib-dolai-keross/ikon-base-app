"use server";
import { cookies } from "next/headers";   // ← Add this line ✅
import sha512 from "crypto-js/sha512";
import ikonBaseApi from "@/ikon/utils/api/ikonBaseApi";
// import { BACKEND_AUTH_URL } from "@/ikon/utils/config/urls";
// import jwt from "jsonwebtoken";

import {
  ForgotPasswordProps,
  GetLoggedInUserProfileDetailsReturnProps,
  GetLoggedInUserProfileReturnProps,
  LoginProps,
  UpdateUserProfileProps,
  ValidateOTPProps,
} from "@/ikon/utils/api/loginService/type";
import { revalidateTag } from "next/cache";
import { apiRequest, apiRequestV2 } from "@/ikon/utils/api/baseApiRequest";
import { getCurrentUserId, getRefreshToken, getTemporaryToken } from "@/ikon/utils/actions/auth";
import { getUserDetailsFromUserId } from "@/ikon/utils/api/userService";

const auth_service_url = `${process.env.IKON_API_BASE_URL}/platform/auth`;
// const auth_service_url = `${BACKEND_AUTH_URL}/auth`;

// after microservices


export const loginV2 = async (loginData: any) => {
  let url = `${auth_service_url}/login`;

  try {
    console.log("RequestURL: ------- " + url);
    // console.log("loginData: ", loginData);

    const response = await apiRequest({
      url,
      method: "POST",
      body: loginData,
    });

    // console.log(response);

    if (response?.status == "failure") {
      throw new Error(response.message);
    }

    // ✅ If OTP step required (temporary token case)
    if (response?.temporaryToken) {
      return { status: "success", text: response };
    }

    // ✅ If login success → store tokens
    if (response?.accessToken && response?.refreshToken) {
      const cookieStore = await cookies();

      cookieStore.set("ikoncloud_next_accessToken", response.accessToken, {
        httpOnly: true,
        path: "/",
      });

      cookieStore.set("ikoncloud_next_refreshToken", response.refreshToken, {
        httpOnly: true,
        path: "/",
      });

      cookieStore.set("ikoncloud_next_accessTokenExpiresIn", String(response.accessTokenExpiresIn), {
        path: "/",
      });

      cookieStore.set("ikoncloud_next_refreshTokenExpiresIn", String(response.refreshTokenExpiresIn), {
        path: "/",
      });

      cookieStore.set("ikoncloud_next_tokenRefreshedAt", Date.now().toString(), {
        path: "/",
      });

      return {
        status: "success",
        text: response,
      };
    }

  } catch (error) {
    return {
      status: "failure",
      text: error instanceof Error ? error.message : "An unknown error occurred",
    };
  }
};


export const otpVerification = async (otpData: any) => {

  let url = `${auth_service_url}/verify-otp`;

  try{

    const temporaryToken = await getTemporaryToken();

    const response = await apiRequest({
      url: url,
      method: "POST",
      body: otpData,
      headers : {
        "Content-Type": "application/json",
        "Authorization" : `Bearer ${temporaryToken}`
      }
    });

    if (response?.status == "failure") {
      console.log("failure response: ", response);
      throw new Error(response.message);
    }

    if (response?.accessToken) {
      const successObject = {
        status: "success",
        text: response,
      };

      return successObject;
    }

  } catch (error) {
    return {
      status: "faliure",
      text:
        error instanceof Error ? error.message : "An unknown error occurred",
    };
  }
}


export const otpRecreate = async (otpMedium: any) => {

  let url = `${auth_service_url}/otp-regenerate`;

  try{

    const temporaryToken = await getTemporaryToken();

    const response = await apiRequest({
      url: url,
      method: "POST",
      body: otpMedium,
      headers : {
        "Content-Type": "application/json",
        "Authorization" : `Bearer ${temporaryToken}`
      }
    });

    if(response?.status == "success"){
      const successObject = {
        status: "success",
        text: response,
      };

      return successObject;
    }

  }catch (error) {
    return {
      status: "faliure",
      text:
        error instanceof Error ? error.message : "An unknown error occurred",
    };
  }


};

export const forgotPassword = async (forgetPasswordData: any) => {

  const url = `${auth_service_url}/forgot-password`

  try {

    const response = await apiRequestV2({
      url: url,
      method: "POST",
      body: forgetPasswordData,
      headers : {
        "Content-Type": "application/json",
      }
    });

    // console.log("response", response);

    if(response?.statusCode == 200){

      const successObject = {
        status: "success",
        text: response.data,
      };

      return successObject;

    }else{

    }

  } catch (error) {
    return {
      status: "faliure",
      text:
        error instanceof Error ? error.message : "An unknown error occurred",
    };
  }

};

export const resetPassword_ = async (resetPasswordData: any) => {

  const url = `${auth_service_url}/reset-password`

  try {

    const response = await apiRequestV2({
      url: url,
      method: "POST",
      body: resetPasswordData,
      headers : {
        "Content-Type": "application/json",
      }
    });

    // console.log("response", response);

    if(response?.statusCode == 200){

      const successObject = {
        status: "success",
        text: response.data,
      };

      return successObject;

    }else{
      return {
      status: "faliure",
      text:
        error instanceof Error ? error.message : "An unknown error occurred",
    };
    }

  } catch (error) {

  }

};



export const loginLocal = async () => {
  // let url = `${auth_service_url}/login`;
  const loginData = {
    // userlogin: "admin@platform",
    userlogin: "john.doe@platform",
    password: "12345678",
    credentialType: "PASSWORD",
  };
  let url = `http://localhost:8084/auth/login`;

  try {
    console.log("RequestURL: ------- " + url);
    // console.log("loginData: ", loginData);
    const response = await apiRequest({
      url: url,
      method: "POST",
      body: loginData,
    });
    if (response?.status == "failure") {
      console.log("failure response: ", response);
      throw new Error(response.message);
    }

    if (response?.accessToken) {
      const successObject = {
        status: "success",
        text: response,
      };

      return successObject;
    }
  } catch (error) {
    return {
      status: "faliure",
      text:
        error instanceof Error ? error.message : "An unknown error occurred",
    };
  }
};

export async function resetRefreshToken() {
  const cookieStore = cookies();

  const refreshToken = (await cookieStore).get("ikoncloud_next_refreshToken")?.value;
  const res = await fetch(`${process.env.IKON_API_BASE_URL}/auth/refresh`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ refreshToken }),
  });

  if (!res.ok) return { status: "failure" };

  const data = await res.json();

  (await cookieStore).set("ikoncloud_next_accessToken", data.accessToken, { httpOnly: true, path: "/" });
  (await cookieStore).set("ikoncloud_next_refreshToken", data.refreshToken, { httpOnly: true, path: "/" });
  (await cookieStore).set("ikoncloud_next_accessTokenExpiresIn", String(data.accessTokenExpiresIn), { path: "/" });
  (await cookieStore).set("ikoncloud_next_refreshTokenExpiresIn", String(data.refreshTokenExpiresIn), { path: "/" });
  (await cookieStore).set("ikoncloud_next_tokenRefreshedAt", Date.now().toString(), { path: "/" });

  return { status: "success", text: data };
}


export const switchToAccount = async (targetAccountId: string) => {
  console.log("switchToAccount");
  let url = `${auth_service_url}/switch-account`;
  const resetTokenRes = await resetRefreshToken();
  console.log("resetTokenRes");
  console.log(resetTokenRes);

  const resetAccountDetails = {
    targetAccountId: targetAccountId,
    refreshToken: resetTokenRes.text.refreshToken,
  };
  const accessToken = resetTokenRes.text.accessToken;
  console.log("resetAccountDetails");

  console.log(resetAccountDetails);
  const reqBody = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify(resetAccountDetails),

    redirect: "follow" as RequestRedirect,
  };
  // console.log(reqBody);
  try {
    const response = await fetch(url, reqBody);
    // console.log("---------------response------------------");
    // console.log(response);
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const responseData = await response.json();

    if (responseData?.status === "failure") {
      throw new Error(responseData.message);
    }

    return {
      status: "success",
      text: responseData,
    };
  } catch (error) {
    return {
      status: "failure",
      text:
        error instanceof Error ? error.message : "An unknown error occurred",
    };
  }
};
// export const switchToAccount = async (accountData: any) => {
//   // let url = `${auth_service_url}/login`;
//   let url = `http://ikonss.keross.com/api/platform/auth/switch-account`;
//   const refresh = await getRefreshToken();

//   try {
//     const response = await apiRequest({
//       url: url,
//       method: "POST",
//       body: accountData,
//       headers: {
//         Accept: "application/json",
//         Authorization: `Bearer ${refresh}`,
//         "Content-Type": "application/json",
//       },
//     });
//     if (response?.status == "failure") {
//       throw new Error(response.message);
//     }
//     if (response?.accessToken) {
//       const successObject = {
//         status: "success",
//         text: response,
//       };
//       return successObject;
//     }
//   } catch (error) {
//     return {
//       status: "faliure",
//       text:
//         error instanceof Error ? error.message : "An unknown error occurred",
//     };
//   }
// };

export const login = async ({ userName, password }: LoginProps) => {
  const result = await ikonBaseApi({
    service: "loginService",
    operation: "login",
    arguments_: [userName, sha512(password).toString()],
    isTicketRequried: false,
  });
  return result.data;
};

export const resetPassword = async ({ userName }: ForgotPasswordProps) => {
  const result = await ikonBaseApi({
    service: "loginService",
    operation: "resetPassword",
    arguments_: [userName],
    isTicketRequried: false,
  });
  return result.data;
};

export const validateOTP = async ({
  temporaryTicket,
  otp,
}: ValidateOTPProps) => {
  const result = await ikonBaseApi({
    service: "loginService",
    operation: "validateOTP",
    arguments_: [temporaryTicket, otp],
    isTicketRequried: false,
  });
  return result.data;
};

export const logout = async () => {
  const result = await ikonBaseApi({
    service: "loginService",
    operation: "logout",
  });
  return result.data;
};
export const getLoggedInUserProfile =
  async (): Promise<GetLoggedInUserProfileReturnProps> => {
    // const result = await ikonBaseApi({
    //   service: "loginService",
    //   operation: "getLoggedInUserProfile",
    // });
    // return result.data;
    const userId = await getCurrentUserId();
    const res = await getUserDetailsFromUserId(userId);
    if (res.status == "success") {
      console.log("USER DETAILS RES TEXT:", res.text);
      return res.text;
    } else {
      return [];
    }
  };

export const getLoggedInUserProfileDetails = async () => {
  // async (): Promise<GetLoggedInUserProfileDetailsReturnProps> => {
  //   const result = await ikonBaseApi({
  //     service: "loginService",
  //     operation: "getLoggedInUserProfileDetails",
  //   });
  //   return result.data;

  const userId = await getCurrentUserId();
  const res = await getUserDetailsFromUserId(userId);
  if (res.status == "success") {
    console.log("USER DETAILS RES TEXT:", res.text);
    return res.text;
  } else {
    return [];
  }
};

export const updateUserProfile = async ({
  userName,
  userPassword,
  userPhone,
  userEmail,
  userThumbnail,
}: UpdateUserProfileProps) => {
  const result = await ikonBaseApi({
    service: "loginService",
    operation: "updateUserProfile",
    arguments_: [userName, userPassword, userPhone, userEmail, userThumbnail],
  });
  revalidateTag("profile");
  return result.data;
};
