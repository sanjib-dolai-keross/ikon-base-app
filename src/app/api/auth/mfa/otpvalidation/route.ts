import { NextResponse } from "next/server";
import { otpVerification } from "@/ikon/utils/api/loginService";
import { updateTokens } from "@/ikon/utils/actions/auth";
import { clearAllCookieSession } from "@/ikon/utils/session/cookieSession";
import {
  getAccessibleSoftwareForUser,
  getSoftwareById,
} from "@/ikon/utils/api/softwareService";

export async function POST(req: Request) {
    try{
        console.log("OTP verification request received");

        const body = await req.json();
        console.log("Request body:", body);

        let defaultAppLink = "/home/";

        const otpDetails = {
            otp: body.otp
        }

        const result = await otpVerification(otpDetails);

        if (result?.status == "success") {
            try {

                 await clearAllCookieSession();

                await updateTokens(
                    result.text.accessToken,
                    result.text.refreshToken,
                    result.text.expiresIn,
                    result.text.refreshExpiresIn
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
            return NextResponse.json({ error: result?.text }, { status: 400 });
        }
        return NextResponse.json({
            success: true,
            message: "Login successful!",
            defaultApp: defaultAppLink,
        });

    }catch (error) {
        console.error("Server error:", error);
        return NextResponse.json(
            { error: "Internal server error" },
            { status: 500 }
        );
    }
}