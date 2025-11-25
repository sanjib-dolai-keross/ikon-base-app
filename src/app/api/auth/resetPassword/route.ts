import { resetPassword_ } from "@/ikon/utils/api/loginService";
import { NextResponse } from "next/server";

export async function POST(req: Request) {

    try {

        const body = await req.json();

        const resetPasswordBody = {
            token : body.token,
            newPassword : body.password,
            credentialType : body.credentialType
        }

        const result = await resetPassword_(resetPasswordBody);

        console.log(result);
        if(result?.status == "success") {
            return NextResponse.json({
                success: true,
                message: "Password reset link send"
            });
        }

    } catch (error) {
        
    }

};