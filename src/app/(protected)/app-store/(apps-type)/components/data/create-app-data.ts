import { createSoftware } from "@/ikon/utils/api/softwareService/index";

export async function creatSoftwareFromData(softwareData: any) {
  return await createSoftware(softwareData);
}
