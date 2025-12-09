import { getActiveAccountId } from "@/ikon/utils/actions/account/index";
// import { getAllSubscribedSoftwaresForClient } from "@/ikon/utils/api/softwareService/index";
import { getAllSubscribedSoftwaresForClient } from "@/ikon/utils/api/softwareSubscriptionService";

async function SubscribedAppData() {
  const accountId = await getActiveAccountId();

  const res = await getAllSubscribedSoftwaresForClient(accountId);

  let subscribedApps = [];
  if (res.status == "success") {
    subscribedApps = res.text;
  }

  return subscribedApps;
}
export default SubscribedAppData;
