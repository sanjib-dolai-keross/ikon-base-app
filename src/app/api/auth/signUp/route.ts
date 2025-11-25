import { NextResponse } from "next/server";

import {
  checkAccountNameAvailibility,
  signUp,
} from "@/ikon/utils/api/accountService";

export async function POST(req: Request) {
  try {
    console.log("SignUp request received");

    const body = await req.json();
    console.log("Request body:", body);
    console.log("------------signInDetails---------------");
    const resultV2 = await signUp(body);
    console.log(resultV2);
    if (resultV2?.status == "success") {
      try {
      } catch (error) {
        console.error("Error in signup data:", error);
        return NextResponse.json(
          { error: "Error in signup data" },
          { status: 500 }
        );
      }
    } else {
      return NextResponse.json({ error: resultV2?.text }, { status: 400 });
    }
    return NextResponse.json({ success: true, message: "signIn successful!" });
  } catch (error) {
    console.error("Server error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function GET(req: Request) {
  try {
    console.log("inside get account name availibity api route");
    const { searchParams } = new URL(req.url);
    const accountName = searchParams.get("accountname");
    console.log(accountName);
    if (!accountName) {
      return NextResponse.json(
        { error: "Missing accountname parameter" },
        { status: 400 }
      );
    }

    const result = await checkAccountNameAvailibility(accountName);
    console.log("route page");
    console.log(result);
    return NextResponse.json(result);
  } catch (error) {
    console.error("Error checking account name availability:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
