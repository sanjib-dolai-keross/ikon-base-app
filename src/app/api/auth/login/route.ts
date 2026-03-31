import { NextResponse } from "next/server";
import { loginV2 } from "@/ikon/utils/api/loginService";
import { updateTemporaryToken, updateTokens } from "@/ikon/utils/actions/auth";
import { clearAllCookieSession } from "@/ikon/utils/session/cookieSession";
import {
  getAccessibleSoftwareForUser,
  getSoftwareById,
} from "@/ikon/utils/api/softwareService";
import { getAllSubscribedSoftwaresForClient } from "@/ikon/utils/api/softwareSubscriptionService";

export async function POST(req: Request) {
  console.log("Inside login route");
  try {
    console.log("Login request received");

    await clearAllCookieSession();

    const body = await req.json();
    // console.log("Request body:", body);

    if (!body.userName || !body.password) {
      return NextResponse.json(
        { error: "Username and password required" },
        { status: 400 }
      );
    }
    let defaultAppLink = `${process.env.URL_PREFIX}/home/`;

    console.log("------------loginDetails---------------");
    const loginDetails = {
      password: body.password,
      userlogin: body.userName,
      credentialType: "PASSWORD",
    };
    // console.log(loginDetails);
    const resultV2 = await loginV2(loginDetails);
    console.log(resultV2);
    if (resultV2?.status == "success") {
      //------------------  // loginV2 -------------------------------

      if(resultV2?.text?.temporaryToken){
        console.log("Temp token : ",resultV2?.text?.temporaryToken);
        try{
          await updateTemporaryToken(resultV2.text.temporaryToken)
        }catch (error) {
          console.error("Error fetching profile data:", error);
          return NextResponse.json(
            { error: "Error fetching profile data" },
            { status: 500 }
          );
        }

        return NextResponse.json({
          success: true,
          mfaEnabled : true
        });
        
      }

      try {
        await updateTokens(
          resultV2.text.accessToken,
          resultV2.text.refreshToken,
          resultV2.text.expiresIn,
          resultV2.text.refreshExpiresIn
        );
        const accSoftware = await getAccessibleSoftwareForUser();
        if (accSoftware.status == "success" && accSoftware.text.length) {
          console.log("accessible softwares --");
          console.log(accSoftware.text);

          const defaultSoftware =
            accSoftware.text.find((item) => item.defaultSoftware)?.softwareId ||
            "";
          const details = await getSoftwareById(defaultSoftware);
          console.log("details");
          console.log(details);
          if (details?.text?.link) {
            defaultAppLink = details?.text?.link;
          }
          console.log("default app link");
          console.log(defaultAppLink);
        }
      } catch (error) {
        console.error("Error fetching profile data:", error);
        return NextResponse.json(
          { error: "Error fetching profile data" },
          { status: 500 }
        );
      }
    } else {
      return NextResponse.json({ error: resultV2?.text }, { status: 400 });
    }
    return NextResponse.json({
      success: true,
      message: "Login successful!",
      defaultApp: defaultAppLink,

    });
  } catch (error) {
    console.error("Server error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
