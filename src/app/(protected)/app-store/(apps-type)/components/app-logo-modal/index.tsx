import React, { useEffect, useState } from "react";
import Tabs from "@/ikon/components/tabs";
import { TabArray } from "@/ikon/components/tabs/type";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/shadcn/ui/dialog";
import {
  IconButtonWithTooltip,
  IconTextButton,
  TextButton,
} from "@/ikon/components/buttons";
import { icons } from "lucide-react";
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
import { Input } from "@/shadcn/ui/input";
import FileInput from "@/ikon/components/file-input";
import Loading from "@/app/(protected)/app-store/(apps-type)/loading";
import { toast } from "sonner";
import SearchInput from "@/ikon/components/search-input";

const selectedIconStyle = {
  color: "hsl(var(--accent-foreground))",
  backgroundColor: "hsl(var(--accent))",
};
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
  useEffect(() => {
    const getInnitaialData = async () => {
      setIsLoading(true);

      if (isAppLogoDialogOpen) {
        if (selectedIcon) {
          setActiveIcon(selectedIcon);
        } else {
          setActiveIcon("");
        }
        if (selectedVideoResourceId) {
          const res = await getFileResourcePlatform(
            selectedVideoResourceId
            // "6aba46ae-d45e-4bcd-be9f-a6380adc2be1"
          );
          const blob = res.text;
          setUploadedVideoFile(blob);
          let imgUrl = URL.createObjectURL(blob);
          setVideoSrc(imgUrl);
        } else {
          setUploadedVideoFile(null);
          setVideoSrc(undefined);
        }
      }
      setSearchIcon("");
      setIsLoading(false);
    };
    getInnitaialData();
    // if (isAppLogoDialogOpen) {
    //   if (selectedIcon) {
    //     setActiveIcon(selectedIcon);
    //   } else {
    //     setActiveIcon("");
    //   }

    //     const res = await getFileResourcePlatform(
    //             "2641e85f-793b-456d-81ac-3ff88adf5e50"
    //             // "6aba46ae-d45e-4bcd-be9f-a6380adc2be1"
    //             // appDetails.text.logoResourceId
    //           );
    //           const blob = URL.createObjectURL(res.text);
    //           setUploadedVideoFile(blob);
    // }
  }, [isAppLogoDialogOpen]);
  const [aspectRatioWiseImages, setAspectRatioWiseImages] =
    useState<AspectRatioWiseImagesProps>();
  const [originalImage, setOriginalImage] = useState<OriginalImageProps>();

  const [activeIcon, setActiveIcon] = useState("");
  const [uploadedVideoFile, setUploadedVideoFile] = useState<File | null>(null);
  // const [videoSrc, setVideoSrc] = useState(undefined);
  const [videoSrc, setVideoSrc] = useState<undefined | string>(undefined);
  const [isLoading, setIsLoading] = useState(true);
  const [searchIcon, setSearchIcon] = useState("");

  // Filter icons by name
  const filteredIcons = Object.entries(icons).filter(([name]) =>
    name.toLowerCase().includes(searchIcon.toLowerCase())
  );
  const handleCropperChange = (
    originalImage: OriginalImageProps,
    aspectRatioWiseImages: AspectRatioWiseImagesProps
  ) => {
    setOriginalImage(originalImage);
    setAspectRatioWiseImages(aspectRatioWiseImages);
  };

  const showVideoPreview = () => {
    console.log(uploadedVideoFile);
    const videoURL = URL.createObjectURL(uploadedVideoFile);
    setVideoSrc(videoURL);
  };
  const handleIconSelection = async () => {
    setIsLoading(true);

    onAppIconSelection("appIcon", activeIcon);
    console.log(aspectRatioWiseImages);
    console.log(originalImage);
    let thumbnail = "";
    if (aspectRatioWiseImages?.icon) {
      let convertedImg = await base64FileUpload(
        aspectRatioWiseImages?.icon,
        originalImage?.name + "_I.webp",
        "image/webp"
      );

      console.log(convertedImg);
      const resource = await saveFileResourcePlatform(convertedImg);
      console.log(resource);
      if (resource?.status == "success") {
        thumbnail = resource.text.files[0].resourceId;
      }
    }

    setAppLogoResourceId(thumbnail);

    let videoResponseId = "";
    const videoResponse = await saveFileResourcePlatform(uploadedVideoFile);
    console.log(videoResponse);
    if (videoResponse?.status == "success") {
      videoResponseId = videoResponse.text.files[0].resourceId;
    }
    setVideoResourceId(videoResponseId);
    setIsLoading(false);
    toast.success("App info updated");
    onCloseAppLogoDialog();
  };

  const handleVideoFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedVideoFile(file);
    }
  };

  const tabArray: TabArray[] = [
    {
      tabName: "App Icon",
      tabId: "app_icon",
      default: true,
      tabContent: (
        <div className="max-h-[70vh] h-[85vh] overflow-y-auto p-2">
          {/* 🔍 Search Bar */}
          <SearchInput
            placeholder="Search icons..."
            value={searchIcon}
            onChange={(e) => setSearchIcon(e.target.value)}
            className=" w-full"
          />

          {/* 🧩 Icon List */}
          <div className="flex flex-wrap">
            {filteredIcons.map(([name, Icon]) => (
              <IconButtonWithTooltip
                key={name}
                tooltipContent={name}
                className="m-2"
                style={name === activeIcon ? selectedIconStyle : undefined}
                type="button"
                onClick={() => setActiveIcon(name)}
              >
                <Icon size={24} />
              </IconButtonWithTooltip>
            ))}
          </div>
        </div>
        // <div className="max-h-[70vh] h-[85vh]">
        //   <div>
        //     {Object.entries(icons).map(([name, Icon]) => (
        //       //   <div key={name} className="flex flex-col items-center">
        //       //     <Icon size={24} />
        //       //     <span className="text-xs mt-1">{name}</span>
        //       //   </div>
        //       <IconButtonWithTooltip
        //         key={name}
        //         tooltipContent={name}
        //         className="m-2"
        //         style={name === activeIcon ? selectedIconStyle : undefined}
        //         type="button"
        //         onClick={() => {
        //           setActiveIcon(name);
        //         }}
        //       >
        //         <Icon size={24} />
        //       </IconButtonWithTooltip>
        //     ))}
        //   </div>
        // </div>
      ),
    },
    {
      tabName: "App logo",
      tabId: "app_logo",
      default: false,
      tabContent: (
        <div className="max-h-[70vh] overflow-auto">
          {" "}
          <ImageCropperProvider
            uploadedImages={null} // or your uploaded file info
            onCropperChange={(original, aspectRatioImages) => {
              handleCropperChange(original, aspectRatioImages);
              // save to state, send to backend, etc.
            }}
          >
            <CropperForm />
          </ImageCropperProvider>
        </div>
      ),
    },
    {
      tabName: "App Video",
      tabId: "app_video",
      default: false,
      tabContent: (
        <div className="flex items-start gap-2 w-full max-h-[70vh] overflow-y-auto h-[85vh] grid">
          <div className="flex w-full">
            <div className="flex w-full">
              <FileInput
                accept="video/*"
                type="file"
                fileNamePlaceholder="Upload Video"
                fileName={uploadedVideoFile?.name || ""}
                onChange={handleVideoFileChange}
              ></FileInput>
            </div>
            <IconTextButton onClick={showVideoPreview} type="button">
              Preview
            </IconTextButton>
          </div>

          <div className="w-100 h-100">
            {videoSrc && (
              <video src={videoSrc} className="h-full w-full" controls />
            )}
          </div>
        </div>
      ),
    },
  ];
  return (
    <div>
      <Dialog open={isAppLogoDialogOpen} onOpenChange={onCloseAppLogoDialog}>
        <DialogContent
          className="max-w-5xl"
          onInteractOutside={(e) => {
            e.preventDefault();
          }}
        >
          <DialogHeader>
            <DialogTitle>App Info Modal</DialogTitle>
          </DialogHeader>
          <form>
            {isLoading ? (
              <div className="space-y-4 h-[50vh] overflow-y-auto p-4">
                <Loading />
              </div>
            ) : (
              <Tabs
                // key={activeTab}
                tabArray={tabArray}
                //   onTabChange={handleTabChange}
                tabListClass="py-6 px-3"
                tabListButtonClass="text-md"
                tabListInnerClass="justify-between items-center"
              />
            )}
          </form>
          <DialogFooter>
            <TextButton
              variant="default"
              type="button"
              onClick={() => {
                handleIconSelection();
                //  handleCropperChange(originalImage, aspectRatioWiseImages);
              }}
            >
              Save
            </TextButton>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
