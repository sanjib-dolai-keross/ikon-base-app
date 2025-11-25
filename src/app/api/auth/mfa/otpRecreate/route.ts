import { NextResponse } from "next/server";
import { otpRecreate } from "@/ikon/utils/api/loginService";


export async function POST(req: Request) {
    try{

        const body = await req.json();

        const otpMediumBody = {
            otpMedium : body.otpMedium
        }

        const result = await otpRecreate(otpMediumBody);

        if(result?.status == "success") {
            return NextResponse.json({
                success: true,
                message: "OTP send successfully"
            });
        }
    }catch (error) {
        console.error("Server error:", error);
        return NextResponse.json(
            { error: "Internal server error" },
            { status: 500 }
        );
    }
}