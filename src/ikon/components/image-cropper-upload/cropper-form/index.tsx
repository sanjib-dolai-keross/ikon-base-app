"use client";

import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  FileImage,
  ImageIcon,
  RotateCcw,
  RotateCw,
  Square,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { memo, useEffect, useState } from "react";
import Image from "next/image";

import ImageCropper from "@/ikon/components/image-cropper-upload/image-cropper";
import { TextButton } from "@/ikon/components/buttons";
import FileInput from "@/ikon/components/file-input";
import { OriginalImageProps, useImageCropper } from "..";
import {
  AspectRatio,
  Input,
  Label,
  ToggleGroup,
  ToggleGroupItem,
  Card,
  CardContent,
} from "ikoncomponents";
import { toast } from "sonner";

/* ---------------- Types ---------------- */
type ActiveState = "landscape" | "potrait" | "icon";

const stateWiseAspectRatio: Record<ActiveState, number> = {
  landscape: 4 / 3,
  potrait: 3 / 4,
  icon: 1 / 1,
};

/* ---------------- Component ---------------- */
function CropperForm() {
  const {
    originalImage,
    setOriginalImage,
    aspectRatioWiseImages,
    setAspectRatioWiseImages,
  } = useImageCropper();

  const [croppedImage, setCroppedImage] = useState<string | null>(null);
  const [activeState, setActiveState] = useState<ActiveState>("icon");
  const [rotationAngle, setRotationAngle] = useState(0);
  const [scale, setScale] = useState(1);
  const [moveDirection, setMoveDirection] = useState({ x: 0, y: 0 });
  const [imageSrc, setImageSrc] = useState<string | null>(null);

  /* ---------------- File Handling ---------------- */
  const handleFileChange = (file?: File) => {
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please select a valid image file.");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setImageSrc(reader.result as string);
      setActiveState("icon");
    };
    reader.readAsDataURL(file);

    setOriginalImage({
      ...originalImage,
      image: file,
      name: file.name,
    });
  };
useEffect(() => {
  if (!imageSrc) return;

  // auto-fill all previews with original image initially
  setAspectRatioWiseImages({
    landscape: imageSrc,
    potrait: imageSrc,
    icon: imageSrc,
  });
}, [imageSrc]);

  useEffect(() => {
    if (originalImage.image) {
      handleFileChange(originalImage.image);
    }
  }, [originalImage.image]);

  /* ---------------- Crop Result ---------------- */
 useEffect(() => {
  if (!croppedImage || !activeState) return;

  setAspectRatioWiseImages((prev) => ({
    landscape: prev?.landscape || "",
    potrait: prev?.potrait || "",
    icon: prev?.icon || "",
    [activeState]: croppedImage,
  }));
}, [croppedImage, activeState]);

useEffect(() => {
  setCroppedImage(null);
}, [activeState]);


  /* ---------------- Preview ---------------- */
  const renderPreview = (state: ActiveState, width: string) => {
    const src =
      croppedImage && activeState === state
        ? croppedImage
        : aspectRatioWiseImages[state];

    return (
      <div className={width}>
        <Label className="mb-2 capitalize">{state}</Label>
        <AspectRatio
          ratio={stateWiseAspectRatio[state]}
          className="bg-muted rounded-md border"
        >
          {src && <Image src={src} alt={state} fill />}
        </AspectRatio>
      </div>
    );
  };

  /* ---------------- Render ---------------- */

 return (
<div className="space-y-6">

    {/* IMAGE META */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="space-y-1">
        <Label>Image Name</Label>
        <FileInput
          accept="image/*"
          fileName={originalImage?.name || ""}
          onChange={(e) =>
            handleFileChange(e.target.files?.[0])
          }
          onFileNameChange={(e) =>
            setOriginalImage({
              ...originalImage,
              name: e.target.value,
            })
          }
        />
      </div>

      <div className="space-y-1">
        <Label>Image Description</Label>
        <Input
          placeholder="Enter image description"
          value={originalImage?.description || ""}
          onChange={(e) =>
            setOriginalImage({
              ...originalImage,
              description: e.target.value,
            })
          }
        />
      </div>
    </div>

    {/* MAIN AREA */}
<div className="grid grid-cols-1 lg:grid-cols-[1fr_220px] gap-6 items-start">

      {/* CROPPER */}
      <div className="space-y-1">
        <Label>Crop Image</Label>

        {/*  FIXED RATIO */}
        <AspectRatio
          ratio={4 / 3}
          className="bg-muted border rounded-md flex items-center justify-center"
        >
          {imageSrc ? (
           <ImageCropper
  key={activeState}               //  IMPORTANT
  src={imageSrc}
  onCroppedImage={setCroppedImage}
  aspectRatio={stateWiseAspectRatio[activeState]}
  rotationAngle={rotationAngle}
  zoomLevel={scale}
  moveDirection={moveDirection}
/>

          ) : (
            <div className="text-center space-y-3">
              <p className="text-muted-foreground">
                Drag & drop image or browse
              </p>
              <TextButton
                variant="outline"
                type="button"
                onClick={() =>
                  document
                    .querySelector<HTMLInputElement>(
                      'input[type="file"]'
                    )
                    ?.click()
                }
              >
                Browse Image
              </TextButton>
            </div>
          )}
        </AspectRatio>

        {/* CONTROLS — unchanged */}
        {/* (your toggle groups remain exactly as-is) */}
      </div>

      {/* PREVIEWS */}
<div className="space-y-4 h-full">
        {renderPreview("landscape", "w-full")}
        {renderPreview("potrait", "w-full")}
        {renderPreview("icon", "w-full")}
      </div>

    </div>
  </div>
);

}

export default memo(CropperForm);
