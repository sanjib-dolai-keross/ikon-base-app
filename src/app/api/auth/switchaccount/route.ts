import { NextResponse } from "next/server";
import { switchToAccount } from "@/ikon/utils/api/loginService";
import { updateTokens } from "@/ikon/utils/actions/auth";
import { getAccountTree } from "@/ikon/utils/api/accountService";
import { setActiveAccountId } from "@/ikon/utils/actions/account";
import { clearAllCookieSession } from "@/ikon/utils/session/cookieSession";
import { toast } from "sonner";

export async function POST(req: Request) {
  try {
    console.log("Account switch request received");
    const body = await req.json();

    if (!body.accountId) {
      return NextResponse.json({ error: "AccoutIdMissing" }, { status: 400 });
    }

    const resetAccountDetails = {
      targetAccountId: body.accountId,
    };
    const resultV2 = await switchToAccount(body.accountId);
    console.log("switch-to-account result is here");
    console.log(resultV2);
    if (resultV2?.status == "success") {
      await clearAllCookieSession();
      try {
        await updateTokens(
          resultV2.text.accessToken,
          resultV2.text.refreshToken,
          resultV2.text.expiresIn,
          resultV2.text.refreshExpiresIn
        );
        // toast.success(
        //   "Account switched successfully ! Redirecting you to home page ..."
        // );
      } catch (error) {
        console.error("Error in switching to account :", error);
        return NextResponse.json(
          { error: "Error in switching to account" },
          { status: 500 }
        );
      }
    } else {
      return NextResponse.json({ error: resultV2?.text }, { status: 400 });
    }

    return NextResponse.json({ success: true, message: "" });
    // return NextResponse.redirect(new URL("/", req.url));
  } catch (error) {
    console.error("Server error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
