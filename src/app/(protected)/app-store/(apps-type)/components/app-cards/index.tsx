"use client";

import Link from "next/link";
import React, { useContext, useEffect, useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { URL_PREFIX } from "@/ikon/utils/config/const";
import { getFileResourcePlatform } from "@/ikon/utils/api/file-upload";
import { AppContext } from "../app-context";
import {
  AspectRatio,
  Button,
  Card,
  CardContent,
  CardHeader,
} from "ikoncomponents";

const appImagePath = `${URL_PREFIX}/assets/images/apps/`;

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

const mobileItems = [
  // {
  //   SOFTWARE_ID: "04da3f30-117a-4d2c-986d-9342849eb458",
  //   SOFTWARE_NAME: "Document Management",
  //   SOFTWARE_DESCRIPTION:
  //     "Store, organize, and track digital documents with full lifecycle control.",
  //   SOFTWARE_VERSION: 1,
  // },
  // {
  //   SOFTWARE_ID: "efaa4f48-626c-4a92-8e72-8ea3f37b0502",
  //   SOFTWARE_NAME: "SSD",
  //   SOFTWARE_DESCRIPTION:
  //     "Create custom dashboards to visualize and track key business metrics.",
  //   SOFTWARE_VERSION: 1,
  // },
];

// Shared grid + card layout for both sections
const GRID_CLASS = "grid gap-6 grid-cols-[repeat(auto-fill,minmax(280px,1fr))]";
const CARD_CLASS = "h-full w-full max-w-[340px] mx-auto flex flex-col";

function AppCards({ items, appType }: { items: any[]; appType?: string }) {
  const type = appType || "all";

  const context = useContext(AppContext);
  if (!context) throw new Error("AppCards must be used within AppProvider");

  const { searchQuery, setSearchQuery, setCurrentSelectedAppData } = context;

  const [customImageURLs, setCustomImageURLs] = useState<
    Record<string, string>
  >({});

  useEffect(() => {
    setCurrentSelectedAppData(items);
    setSearchQuery("");

    async function fetchImages() {
      const entries = await Promise.all(
        items.map(async (item) => {
          if (item.logoResourceId) {
            try {
              const res = await getFileResourcePlatform(item.logoResourceId);
              const blob = res.text;
              if (blob) {
                return [item.softwareId, URL.createObjectURL(blob)];
              }
            } catch (err) {
              console.warn("Image load failed:", err);
            }
          }
          return [item.softwareId, null];
        })
      );

      const validEntries = Object.fromEntries(
        entries.filter(([_, url]) => url)
      );

      setCustomImageURLs(validEntries);
    }

    fetchImages();
  }, [items, setCurrentSelectedAppData, setSearchQuery]);

  const [seeAllWebApp, setSeeAllWebApp] = useState(true);
  const [seeAllMobileApp, setSeeAllMobileApp] = useState(true);

  const normalizedSearch = (searchQuery || "").toLowerCase();

  return (
    <>
      {/* ================= WEB APPS ================= */}
      <div className="flex items-center gap-3 my-3">
        <Button
          size="sm"
          variant="outline"
          onClick={() => setSeeAllWebApp((prev) => !prev)}
        >
          Web Application {seeAllWebApp ? <ChevronDown /> : <ChevronUp />}
        </Button>
      </div>

      {seeAllWebApp && (
        <div className={GRID_CLASS}>
          {items
            .filter((item) =>
              item?.softwareName?.toLowerCase().includes(normalizedSearch)
            )
            .map((item) => (
              <Card key={item.softwareId} className={CARD_CLASS}>
                <Link
                  href={`/app-store/${
                    item.softwareId
                  }?name=${encodeURIComponent(
                    item.softwareName.replace(/\s+/g, "-")
                  )}`}
                  className="flex flex-col h-full"
                >
                  <CardHeader className="p-3">
                    <AspectRatio ratio={16 / 9}>
                      <img
                        src={
                          customImageURLs[item.softwareId] ||
                          imageMap[item.softwareName] ||
                          imageMap["Default"]
                        }
                        alt="App"
                        className="rounded-md w-full h-full object-cover"
                      />
                    </AspectRatio>
                  </CardHeader>

                  <CardContent className="p-3 pt-1 space-y-1 mt-auto">
                    <div className="flex justify-between items-center text-sm">
                      <h1 className="truncate font-medium">
                        {item.softwareName}
                      </h1>
                      <small className="text-xs text-muted-foreground">
                        V{item.softwareVersion}
                      </small>
                    </div>
                    <p className="text-xs text-muted-foreground line-clamp-2">
                      {item.softwareDescription}
                    </p>
                  </CardContent>
                </Link>
              </Card>
            ))}
        </div>
      )}

      {/* ================= MOBILE APPS ================= */}
      <div className="flex items-center gap-3 my-3">
        <Button
          size="sm"
          variant="outline"
          onClick={() => setSeeAllMobileApp((prev) => !prev)}
        >
          Mobile Application {seeAllMobileApp ? <ChevronDown /> : <ChevronUp />}
        </Button>
      </div>

      {seeAllMobileApp &&
        (mobileItems.length === 0 ? (
          <div className="text-sm text-muted-foreground text-center py-6">
            No mobile applications available
          </div>
        ) : (
          <div className={GRID_CLASS}>
            {mobileItems
              .filter((item) =>
                item.SOFTWARE_NAME.toLowerCase().includes(normalizedSearch)
              )
              .map((item) => (
                <Card key={item.SOFTWARE_ID} className={CARD_CLASS}>
                  <Link
                    href={`/app-store/${
                      item.SOFTWARE_ID
                    }?name=${encodeURIComponent(
                      item.SOFTWARE_NAME.replace(/\s+/g, "-")
                    )}&type=${type}`}
                    className="flex flex-col h-full"
                  >
                    <CardHeader className="p-3">
                      <AspectRatio ratio={16 / 9}>
                        <img
                          src={
                            imageMap[item.SOFTWARE_NAME] || imageMap["Default"]
                          }
                          alt="App"
                          className="rounded-md w-full h-full object-cover"
                        />
                      </AspectRatio>
                    </CardHeader>

                    <CardContent className="p-3 pt-1 space-y-1 mt-auto">
                      <div className="flex justify-between items-center text-sm">
                        <h1 className="truncate font-medium">
                          {item.SOFTWARE_NAME}
                        </h1>
                        <small className="text-xs text-muted-foreground">
                          V{item.SOFTWARE_VERSION}
                        </small>
                      </div>
                      <p className="text-xs text-muted-foreground line-clamp-2">
                        {item.SOFTWARE_DESCRIPTION}
                      </p>
                    </CardContent>
                  </Link>
                </Card>
              ))}
          </div>
        ))}
    </>
  );
}

export default AppCards;
