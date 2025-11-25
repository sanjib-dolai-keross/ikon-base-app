"use server";

import { getAccountActivity } from "@/ikon/utils/api/loggerService";

export async function getCurrentAccountActivty(
  startTs: any,
  endTs: any,
  nextCursorTs: any,
  limit: number
) {
  const accountActivtyList = await getAccountActivity(
    startTs,
    endTs,
    nextCursorTs,
    limit
  );
  return accountActivtyList;
}
