'use client';

import { useEffect, useState } from "react";
import { useParams, useSearchParams } from "next/navigation";
import Link from "next/link";

import AppComponent from "@/app/(protected)/app-store/[softwareId]/components/appComponent";
import AppStoreBreadcrumb from "@/app/(protected)/app-store/[softwareId]/components/appStoreBreadcrumb";
import AllAppData from "@/app/(protected)/app-store/(apps-type)/components/data/all-app-data";

const appImagePath = `${process.env.NEXT_PUBLIC_URL_PREFIX}/assets/images/apps/`;

const imageMap: Record<string, string> = {
  "Document Management": appImagePath + "document-management.webp",
  "Sales CRM": appImagePath + "sales-crm.webp",
  "Resource Management": appImagePath + "resource-management.webp",
  "Task Management": appImagePath + "task-management.webp",
  "Customer Support": appImagePath + "customer-support.webp",
  "Deployment Management": appImagePath + "deployment-management.webp",
  ITSM: appImagePath + "itsm.webp",
  "Project Management": appImagePath + "project-management.webp",
  "Supplier Management": appImagePath + "supplier-management.webp",
  HCM: appImagePath + "hcm.webp",
  CCC: appImagePath + "ccc.webp",
  SSD: appImagePath + "ssd.webp",
  "Release Management": appImagePath + "release-management.webp",
  "AI-ML Workbench": appImagePath + "ai.webp",
  "Digital Twin": appImagePath + "digital-twin.webp",
  Default: appImagePath + "release-management.webp",
};

export default function Page() {
  const params = useParams();
  const searchParams = useSearchParams();

  const softwareId = params?.softwareId as string;
  const appType = searchParams.get("type"); // ✅ now fully safe

  const [allApps, setAllApps] = useState<any[]>([]);

  // ✅ Client-safe data loading
  useEffect(() => {
    AllAppData().then(setAllApps);
  }, []);

  return (
    <>
      <AppStoreBreadcrumb softwareId={softwareId} />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-3 overflow-y-scroll h-full">
        <div className="md:col-span-3 relative">
          <AppComponent params={{ softwareId }} />
        </div>

        <div className="md:col-span-1">
          <div className="top-0 sticky right-0">
            <h1 className="text-3xl font-semibold mb-3">
              People also View
            </h1>

            <div className="flex flex-col gap-3 h-full overflow-y-auto pl-4">
              {allApps.map((item: any) =>
                [
                  "Base App",
                  "SSD NEW",
                  "Customer Support - Microservice",
                  "IKON DevZone",
                  "Water Management - TCS",
                ].includes(item.softwareName) ? null : (
                  <div key={item.softwareId}>
                    <Link
                      href={`/app-store/${item.softwareId}?name=${encodeURIComponent(
                        item.softwareName.replace(/\s+/g, "-")
                      )}`}
                    >
                      <div className="flex flex-row gap-5">
                        <div className="self-center">
                          <div className="w-20 h-14">
                            <img
                              src={
                                imageMap[item.softwareName] ||
                                imageMap["Default"]
                              }
                              alt={item.softwareName}
                              className="rounded-lg w-full h-full"
                            />
                          </div>
                        </div>

                        <div className="flex flex-col">
                          <h1 className="text-xl font-semibold">
                            {item.softwareName}
                          </h1>
                          <p className="text-lg">Free</p>
                        </div>
                      </div>
                    </Link>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
