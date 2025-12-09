"use client";
import { ReactNode, useState } from "react";
import AppsToggle from "@/app/(protected)/app-store/(apps-type)/components/apps-toggle";
import AppSearchByName from "@/app/(protected)/app-store/(apps-type)/components/app-search";
import { AppStateProvider } from "@/app/(protected)/app-store/(apps-type)/components/app-context";
import { IconButtonWithTooltip } from "@/ikon/components/buttons";
import { Plus } from "lucide-react";
import CreateAppModal from "@/app/(protected)/app-store/(apps-type)/components/create-app-modal";
import RequestAppModal from "@/app/(protected)/app-store/(apps-type)/components/request-app-modal";

function Layout({ children }: Readonly<{ children: ReactNode }>) {
  const [isCreateNewAppModalOpen, setIsCreateNewAppModalOpen] = useState(false);
  const [isRequestAppModalOpen, setIsRequestAppModalOpen] = useState(false);

  // const allApps = await AllAppData();
  console.log("inside app-types layout");

  return (
    <AppStateProvider>
      <div className="flex flex-col gap-3 h-full">
        <div className="flex gap-3">
          <AppsToggle />
          {/* <AppFilter  /> */}
          <div className="ml-auto flex gap-3">
            <AppSearchByName />
            <IconButtonWithTooltip
              tooltipContent="Create new app"
              onClick={() => setIsCreateNewAppModalOpen(true)}
            >
              <Plus />
            </IconButtonWithTooltip>
            <IconButtonWithTooltip
              tooltipContent="Request app"
              onClick={() => setIsRequestAppModalOpen(true)}
            >
              <Plus />
            </IconButtonWithTooltip>
            <CreateAppModal
              open={isCreateNewAppModalOpen}
              onClose={() => setIsCreateNewAppModalOpen(false)}
            />
            <RequestAppModal
              open={isRequestAppModalOpen}
              onClose={() => setIsRequestAppModalOpen(false)}
            />
          </div>
        </div>
        <div className="flex-grow overflow-auto">{children}</div>
      </div>
    </AppStateProvider>
  );
}

export default Layout;
