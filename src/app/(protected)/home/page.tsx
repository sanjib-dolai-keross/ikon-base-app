"use client";

import { FolderCode } from "lucide-react";
import Link from "next/link";
import { getActiveAccountId } from "@/ikon/utils/actions/account";
import { getAccessibleSoftwareForUser, getAvailableSoftwaresForAccount } from "@/ikon/utils/api/softwareService";
import { Icon, IconButtonWithTooltip, useDialog } from "ikoncomponents";
import { useEffect, useState } from "react";
import kerossSymble from "../../../../public/assets/images/dark/symble-keross.png";
import Image from "next/image";

export default function Home() {
  const { openDialog } = useDialog();
  const [softwares, setSoftwares] = useState<any>([]);

  function toPascalCase(icon: string) {
    return icon
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join("");
  }

  const workInProgress = () => {
    openDialog({
      title: "Work In Progress",
      // icon:List,
      description: "We are Currently working in this section . ",
      confirmText: "Ok",
    });
  };

  useEffect(() => {
    async function fetchData() {
      const activeAccountId = await getActiveAccountId();
      const softwares = await getAccessibleSoftwareForUser();
        console.log("Available Softwares →", softwares);
      const softwareMap = softwares.status === "success" ? softwares.text : [];

      const visibleSoftwares = softwareMap.filter(
        (item) => item.visible === true
      );
      console.log("Visible Softwares →", visibleSoftwares);
      setSoftwares(visibleSoftwares);
    }

    fetchData();
  }, []);

  return (
    <div className="relative p-0 m-0 w-full h-full bg-gradient-to-b from-[#3a1c5e] via-[#3c4d73] to-[#3f4873] overflow-hidden  dark:bg-black">
    {/* // <div className="relative p-0 m-0 w-full h-full  bg-gradient-to-b
    // from-[hsl(var(--secondary))]
    // via-[hsl(var(--primary))]
    // to-[hsl(var(--primary))]"> */}
     
     <div className="mt-[20vh] flex gap-4 justify-center">
        {softwares.map((item) => {
          const hasIcon = item.icon && item.icon.trim() !== "";

          return (
            <Link href={item.link ?? "#"} key={item.softwareId}>
              <IconButtonWithTooltip
                tooltipContent={item.softwareName}
                className="h-fit! w-fit! px-4! py-3! bg-secondary"
              >
                <div className="flex flex-col items-center gap-1">
                  {hasIcon ? (
                    <Icon name={toPascalCase(item.icon)} className="h-5 w-5" />
                  ) : (
                    <FolderCode className="h-5 w-5" />
                  )}
                </div>
              </IconButtonWithTooltip>
            </Link>
          );
        })}
      </div>
      {/* <div
                className="absolute flex gap-2 items-center justify-center p-4 px-8 rounded-full z-10 backdrop-blur-md"
                style={{
                    backgroundColor: "rgba(255, 255, 255, 0.15)",
                    bottom: "6rem",
                    left: "53%",
                    transform: "translateX(-50%)",
                }}
                onClick={workInProgress}
            >
                <span className="text-foreground"> AI Assitant</span>

                <Image
                    src={kerossSymble}
                    alt="ikon-logo"
                    width={40}
                    height={40}
                    className="rounded-full"
                />
            </div> */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[250px] bg-[#3A3568] opacity-80 rounded-t-full pointer-events-none"></div>
    </div>
  );
}
