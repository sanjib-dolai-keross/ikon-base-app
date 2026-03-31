"use client";

import React, { useEffect, useState } from "react";
import Tabs from "@/ikon/components/tabs";
import { TabArray } from "@/ikon/components/tabs/type";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  IconButtonWithTooltip,
  IconTextButton,
  Card,
  CardContent,
} from "ikoncomponents";

import { icons, Save } from "lucide-react";
import CropperForm from "@/ikon/components/image-cropper-upload/cropper-form";
import {
  ImageCropperProvider,
  AspectRatioWiseImagesProps,
  OriginalImageProps,
} from "@/ikon/components/image-cropper-upload";

import {
  base64FileUpload,
  getFileResourcePlatform,
  saveFileResourcePlatform,
} from "@/ikon/utils/api/file-upload";

import FileInput from "@/ikon/components/file-input";
import SearchInput from "@/ikon/components/search-input";
import Loading from "@/app/(protected)/app-store/(apps-type)/loading";
import { toast } from "sonner";

/* ---------------- Styles ---------------- */
const selectedIconStyle = {
  color: "hsl(var(--accent-foreground))",
  backgroundColor: "hsl(var(--accent))",
};

/* ---------------- Component ---------------- */
export default function AppLogoComponent({
  isAppLogoDialogOpen,
  onCloseAppLogoDialog,
  onAppIconSelection,
  selectedIcon,
  setAppLogoResourceId,
  setVideoResourceId,
  selectedVideoResourceId,
}: {
  isAppLogoDialogOpen: boolean;
  onCloseAppLogoDialog: () => void;
  onAppIconSelection: (field: string, value: string) => void;
  selectedIcon: string;
  setAppLogoResourceId: (id: string) => void;
  setVideoResourceId: (id: string) => void;
  selectedVideoResourceId?: string;
}) {
  /* ---------------- State ---------------- */
  const [activeIcon, setActiveIcon] = useState("");
  const [searchIcon, setSearchIcon] = useState("");

  const [originalImage, setOriginalImage] =
    useState<OriginalImageProps>();
  const [aspectRatioWiseImages, setAspectRatioWiseImages] =
    useState<AspectRatioWiseImagesProps>();

  const [uploadedVideoFile, setUploadedVideoFile] =
    useState<File | null>(null);
  const [videoSrc, setVideoSrc] = useState<string | undefined>();

  const [isLoading, setIsLoading] = useState(false);

  /* ---------------- Initial Load ---------------- */
  useEffect(() => {
    if (!isAppLogoDialogOpen) return;

    setActiveIcon(selectedIcon || "");
    setSearchIcon("");

    let objectUrl: string | undefined;

    const loadVideo = async () => {
      if (!selectedVideoResourceId) {
        setVideoSrc(undefined);
        setUploadedVideoFile(null);
        return;
      }

      setIsLoading(true);
      try {
        const res = await getFileResourcePlatform(
          selectedVideoResourceId
        );
        const blob = res.text as Blob;
        objectUrl = URL.createObjectURL(blob);
        setVideoSrc(objectUrl);
      } finally {
        setIsLoading(false);
      }
    };

    loadVideo();

    return () => {
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [isAppLogoDialogOpen, selectedIcon, selectedVideoResourceId]);

  /* ---------------- Cropper ---------------- */
  const handleCropperChange = (
    original: OriginalImageProps,
    aspectImages: AspectRatioWiseImagesProps
  ) => {
    setOriginalImage(original);
    setAspectRatioWiseImages(aspectImages);
  };

  /* ---------------- Video Upload ---------------- */
  const handleVideoFileChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const url = URL.createObjectURL(file);
    setUploadedVideoFile(file);
    setVideoSrc(url);
  };

  /* ---------------- Save ---------------- */
  const handleSave = async () => {
    setIsLoading(true);
    try {
      onAppIconSelection("appIcon", activeIcon);

      if (aspectRatioWiseImages?.icon && originalImage) {
        const converted = await base64FileUpload(
          aspectRatioWiseImages.icon,
          `${originalImage.name}_icon.webp`,
          "image/webp"
        );

        const res = await saveFileResourcePlatform(converted);
        if (res?.status === "success") {
          setAppLogoResourceId(res.text.files[0].resourceId);
        }
      }

      if (uploadedVideoFile) {
        const res = await saveFileResourcePlatform(uploadedVideoFile);
        if (res?.status === "success") {
          setVideoResourceId(res.text.files[0].resourceId);
        }
      }

      toast.success("App assets updated");
      onCloseAppLogoDialog();
    } catch {
      toast.error("Failed to update app assets");
    } finally {
      setIsLoading(false);
    }
  };

  /* ---------------- Icons ---------------- */
  const filteredIcons = Object.entries(icons).filter(
    ([name]) =>
      name.toLowerCase().includes(searchIcon.toLowerCase())
  );

  /* ---------------- Tabs ---------------- */
  const tabArray: TabArray[] = [
    {
  tabName: "App Icon",
  tabId: "app_icon",
  default: true,
  tabContent: (
<div className="h-full flex flex-col gap-4">

      {/* SEARCH — FIXED */}
      <SearchInput
        placeholder="Search icons..."
        value={searchIcon}
        onChange={(e) => setSearchIcon(e.target.value)}
      />

      {/* ICON GRID — ONLY THIS SCROLLS */}
      <div className="flex-1 overflow-y-auto pr-1">
        <div className="flex flex-wrap">
          {filteredIcons.map(([name, Icon]) => (
            <IconButtonWithTooltip
              key={name}
              tooltipContent={name}
              className="m-2"
              style={
                name === activeIcon
                  ? selectedIconStyle
                  : undefined
              }
              onClick={() => setActiveIcon(name)}
            >
              <Icon size={22} />
            </IconButtonWithTooltip>
          ))}
        </div>
      </div>

    </div>
  ),
},
    {
  tabName: "App Logo",
  tabId: "app_logo",
  tabContent: (
    <ImageCropperProvider
      uploadedImages={null}
      onCropperChange={handleCropperChange}
    >
      <CropperForm />
    </ImageCropperProvider>
  ),
},
    {
  tabName: "App Video",
  tabId: "app_video",
  tabContent: (
    <div className="space-y-4">
      <FileInput
        accept="video/*"
        fileName={uploadedVideoFile?.name || ""}
        onChange={handleVideoFileChange}
      />

      {videoSrc && (
        <video
          src={videoSrc}
          controls
          className="w-full rounded-md border"
        />
      )}
    </div>
  ),
}
  ];

  /* ---------------- Render ---------------- */
  return (
    <Dialog
      open={isAppLogoDialogOpen}
      onOpenChange={(v) => !v && onCloseAppLogoDialog()}
    >
<DialogContent className="max-w-3xl w-full h-[85vh] flex flex-col bg-background p-6">

        {/* HEADER */}
        <DialogHeader className="text-center pt-1">
          <DialogTitle className="text-center">
            App Assets
          </DialogTitle>
        </DialogHeader>

        {/* BODY — TABS FIXED */}
       {/* BODY — THIS IS THE ONLY SCROLL AREA */}
<div className="flex-1 min-h-0 overflow-y-auto px-4">
  {isLoading ? (
    <div className="h-full flex items-center justify-center">
      <Loading />
    </div>
  ) : (
    <Tabs
      tabArray={tabArray}
      tabListClass="px-1"
      tabListButtonClass="text-sm"
    />
  )}
</div>


        {/* FOOTER */}
        <DialogFooter className="pt-2 border-t border-border px-2 mb-2">
          <IconTextButton onClick={handleSave}>
           <Save/> Save
          </IconTextButton>
        </DialogFooter>

      </DialogContent>
    </Dialog>
  );
}
