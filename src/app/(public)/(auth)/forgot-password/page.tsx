import ForgotPasswordForm from "./ForgotPasswordForm";

async function validateToken(token: string, credentialType: string) {
  try {
    const res = await fetch(
      `${process.env.IKON_API_BASE_URL}/platform/auth/reset-password?token=${token}&credentialType=${credentialType}`,
      { cache: "no-store" } // ensures it doesn't cache the response
    );

    if (!res.ok) {
      return { ok: false, error: "Invalid or expired link." };
    }

    const data = await res.text();
    return { ok: true, data };
  } catch (err) {
    console.error("Token validation failed", err);
    return { ok: false, error: "Failed to validate link." };
  }
}

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ token: string; credentialType: string }>;
}) {
  const { token, credentialType } = await searchParams;
  //const credentialType = await searchParams.credentialType || "PASSWORD";

  if (!token) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-red-600">Missing reset token.</p>
      </div>
    );
  }

  const result = await validateToken(token, credentialType);

  if (!result.ok) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-red-600">{result.error}</p>
      </div>
    );
  }


  return <ForgotPasswordForm token={token} credentialType={credentialType} />;
}
