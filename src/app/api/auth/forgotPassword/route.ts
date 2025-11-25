import { forgotPassword } from "@/ikon/utils/api/loginService";
import { NextResponse } from "next/server";

export async function POST(req: Request) {

    try {

        const body = await req.json();

        const forgotPasswordBody = {
            userlogin : body.userlogin,
            credentialType: body.credentialType
        }

        const result = await forgotPassword(forgotPasswordBody);
        console.log(result);
        if(result?.status == "success") {
            return NextResponse.json({
                success: true,
                message: "Password reset link send"
            });
        }

    }catch (error) {
        
    }
}