import { getActiveAccountId } from "@/ikon/utils/actions/account/index";
import {
  getAllSoftwares,
  getAvailableSoftwaresForAccount,
} from "@/ikon/utils/api/softwareService/index";

async function AllAppData() {
  const accountId = await getActiveAccountId();
  //console.log("--- from AllAppData page ----");
  let allApps = [];
  const res = await getAvailableSoftwaresForAccount(accountId);

  if (res.status == "success") {
    allApps = res.text;
  }

  return allApps;
}
export default AllAppData;
