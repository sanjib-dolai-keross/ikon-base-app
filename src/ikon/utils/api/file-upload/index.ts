"use server";
import { AxiosResponse } from "axios";
import { axiosInstance } from "@/ikon/utils/api/ikonBaseApi";
import { apiRequest } from "@/ikon/utils/api/baseApiRequest";

import { v4 } from "uuid";
import { FileinfoProps } from "@/ikon/utils/api/file-upload/type";
import { getTicket } from "@/ikon/utils/actions/auth";
import { UPLOAD_URL } from "@/ikon/utils/config/urls";
import { loginLocal } from "../loginService";

const file_service_url = `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/platform/file-resource`; // some issue in api

export const getFileResourcePlatform = async (file_resource_Id: string) => {
  console.log("inside getFileResourcePlatform ");
  try {
    let url = `${file_service_url}/download/${file_resource_Id}`;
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

export const saveFileResourcePlatform = async (resourceFile: File) => {
  console.log("inside getFileResourcePlatform ");
  console.log(resourceFile);
  try {
    let url = `${file_service_url}/upload/platform`;

    const formData = new FormData();
    formData.append("file", resourceFile);
    console.log(formData);
    const response = await apiRequest({
      method: "POST",
      url: url,
      body: formData,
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

// export const getFileResourcePlatform = async (file_resource_Id: string) => {
//   console.log("inside getFileResourcePlatform ");
//   try {
//     let tokenReq = await loginLocal();
//     if (tokenReq?.status == "success") {
//       let url = `http://localhost:8082/file-resource/download/${file_resource_Id}`;
//       const response = await apiRequest({
//         method: "GET",
//         url: url,
//         headers: {
//           Authorization: `Bearer ${tokenReq.text.accessToken}`,
//         },
//         // isAutorizationRequired: true,
//       });
//       if (response?.status == "failure") {
//         throw new Error(response.message);
//       }

//       return { status: "success", text: response };
//     }
//   } catch (error) {
//     return {
//       status: "faliure",
//       text:
//         error instanceof Error ? error.message : "An unknown error occurred",
//     };
//   }
// };

// export const saveFileResourcePlatform = async (resourceFile: File) => {
//   console.log("inside getFileResourcePlatform ");
//   console.log(resourceFile);
//   try {
//     let tokenReq = await loginLocal();
//     if (tokenReq?.status == "success") {
//       let url = `http://localhost:8082/file-resource/upload/platform`;

//       const formData = new FormData();
//       formData.append("file", resourceFile);
//       console.log(formData);
//       const response = await apiRequest({
//         method: "POST",
//         url: url,
//         body: formData,
//         headers: {
//           Authorization: `Bearer ${tokenReq.text.accessToken}`,
//         },
//         // isAutorizationRequired: true,
//       });
//       if (response?.status == "failure") {
//         throw new Error(response.message);
//       }

//       return { status: "success", text: response };
//     }
//   } catch (error) {
//     return {
//       status: "faliure",
//       text:
//         error instanceof Error ? error.message : "An unknown error occurred",
//     };
//   }
// };

export async function singleFileUpload(
  file: File,
  resourceId?: string
): Promise<FileinfoProps> {
  const formData = new FormData();
  formData.append("file", file);

  const fileInfo = {} as FileinfoProps;
  fileInfo["resourceId"] = resourceId || v4();
  fileInfo["resourceName"] = file.name;
  fileInfo["resourceSize"] = file.size;
  fileInfo["resourceType"] = file.type;

  const globalTicket = (await getTicket()) || "";
  const queryParams = new URLSearchParams({
    ticket: globalTicket,
    resourceId: fileInfo["resourceId"],
  });
  try {
    const result: AxiosResponse<unknown> = await axiosInstance({
      method: "POST",
      url: `${UPLOAD_URL}?${queryParams.toString()}`,
      data: formData,
      responseType: "json",
      headers: { "Content-Type": "multipart/form-data" },
    });
    console.log("File upload result:", result);
  } catch (error) {
    throw error;
  }

  return fileInfo;
}

export async function multipleFileUpload(
  files: File[],
  resourceId?: string
): Promise<FileinfoProps[]> {
  const fileInfos: FileinfoProps[] = [];
  for (const file of files) {
    const fileInfo = await singleFileUpload(file, resourceId);
    fileInfos.push(fileInfo);
  }
  return fileInfos;
}

export async function base64FileUpload(
  base64File: string,
  resourceName: string,
  resourceType: string,
  resourceId?: string
): Promise<FileinfoProps> {
  const base64 = base64File.split(",")[1];
  const byteCharacters = atob(base64);
  const byteNumbers = new Array(byteCharacters.length);
  for (let i = 0; i < byteCharacters.length; i++) {
    byteNumbers[i] = byteCharacters.charCodeAt(i);
  }
  const byteArray = new Uint8Array(byteNumbers);
  const blob = new Blob([byteArray], { type: resourceType });
  const file = new File([blob], resourceName, { type: resourceType });
  // return await singleFileUpload(file, resourceId);
  return file;
}
