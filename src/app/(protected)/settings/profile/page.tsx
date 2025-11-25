import React from "react";
import { getProfileData } from "@/ikon/utils/actions/auth";
import ProfileForm from "./components/profile-form";

export default async function page() {
  const profileData = await getProfileData();

  try {
  } catch (error) {
    console.error(error);
  }

  return (
    <>
      <ProfileForm profileData={profileData} />
    </>
  );
}
