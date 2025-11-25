"use server";

import { getUserActivity } from "@/ikon/utils/api/loggerService";


export async function getUserActivty(userId: string,startTs:any,endTs:any,nextCursorTs:any,limit:number) {
  const userActivtyList = await getUserActivity(userId,startTs,endTs,nextCursorTs,limit);
  return userActivtyList;
}
