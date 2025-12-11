import { getActiveAccountId } from "@/ikon/utils/actions/account/index";
import { getCurrentUserId } from "@/ikon/utils/actions/auth";
import { getMySoftwares } from "@/ikon/utils/api/softwareService/index";
import { getAllSoftwaresManagedByMe } from "@/ikon/utils/api/softwareSubscriptionService";

async function MyAppData() {
  const accountId = await getActiveAccountId();

  //console.log("--- from my app data page ----");
  const res = await getAllSoftwaresManagedByMe(accountId);
  let myApps = [];
  if (res.status == "success") {
    myApps = res.text;
  }
  return myApps;
}
export default MyAppData;
