"use client";

import { BASE_URL } from "@/ikon/utils/config/urls";
import { useRouter } from "next/navigation";

function Root() {
  console.log("Root page#######");
  const router = useRouter();
  router.push(`${BASE_URL}/home`);
  return <></>;
}

export default Root;
// "use client";

// import { useEffect } from "react";
// import { useRouter } from "next/navigation";
// import { BASE_URL } from "@/ikon/utils/config/urls";

// export default function Root() {
//   console.log("Root page#######");
//   const router = useRouter();

//   useEffect(() => {
//     router.push(`${BASE_URL}/home`);
//   }, [router]);

//   return null;
// }
