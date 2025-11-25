"use server";

import { getAccountBillingActivity } from "@/ikon/utils/api/loggerService";

export async function getCurrentAccountBillingActivty(
  startTs: any,
  endTs: any,
  nextCursorTs: any,
  limit: number
) {
  const accountBillingActivtyList = await getAccountBillingActivity(
    startTs,
    endTs,
    nextCursorTs,
    limit
  );
  return accountBillingActivtyList;
}
