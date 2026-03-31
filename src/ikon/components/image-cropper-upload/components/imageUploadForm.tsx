import React, { act, memo, useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  Image as ImageIcon,
  FileImage,
  Square,
  ZoomIn,
  ZoomOut,
  ArrowUp,
  ArrowDown,
  ArrowRight,
  ArrowLeft,
  RotateCw,
  RotateCcw,
  Upload,
} from "lucide-react";

import CropperImg from "@/ikon/components/image-cropper-upload/components/cropperImg";
import { Button, Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, Input, Label } from "ikoncomponents";

type ActiveState = "first" | "second" | "third";

interface ImageFormProps {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  onImageSubmit: (data: string | null) => void;
}
const ImageForm: React.FC<ImageFormProps> = ({
  open,
  setOpen,
  onImageSubmit,
}) => {
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [croppedImage, setCroppedImage1] = useState<string | null>(null); // Ensure null when no cropped image
  const [prevImgState1, setPrevImgState1] = useState<string | null>(null);
  const [prevImgState2, setPrevImgState2] = useState<string | null>(null);
  const [prevImgState3, setPrevImgState3] = useState<string | null>(null);
  const [aspectRatio, setAspectRatio] = useState<number>(4 / 3); // Default is 4:3 aspect ratio
  const [activeState, setActiveState] = useState<ActiveState>("first");
  const [fileName, setFileName] = useState<string | undefined>("");

  const [rotationAngle, setRotationAngle] = useState(0); // State to track the rotation angle
  const [zoomLevel, setZoomLevel] = useState(1); // Zoom level
  const [moveDirection, setMoveDirection] = useState<{ x: number; y: number }>({
    x: 0,
    y: 0,
  });

  const [scale, setScale] = useState(1); // Initial scale set to 1

  const handleImageSubmit = () => {
    console.log("Image Submit Button is pressed");
    console.log(prevImgState3);
    onImageSubmit(prevImgState3);
    setOpen(false);
  };

  // Handle zoom in
  const zoomIn = () => {
    setScale((prevScale) => {
      const newScale = prevScale + 0.2;
      if (newScale <= 2) {
        // Ensure scale does not exceed the max value
        return newScale;
      }
      return prevScale;
    });
  };

  // Handle zoom out
  const zoomOut = () => {
    setScale((prevScale) => {
      const newScale = prevScale - 0.2;
      if (newScale >= 0.2) {
        // Ensure scale does not go below the min value
        return newScale;
      }
      return prevScale;
    });
  };

  const handleDrop = (event: React.DragEvent) => {
    event.preventDefault();
    const file = event.dataTransfer.files[0];

    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImageSrc(reader.result as string);
        setFileName((prevFileName) => prevFileName || file.name);
      };
      reader.readAsDataURL(file);
    } else {
      alert("Please drop a valid image file.");
    }
  };

  // Handle the drag over event (for allowing drop)
  const handleDragOver = (event: React.DragEvent) => {
    event.preventDefault();
  };

  const handleCroppedImage = (imageUrl: string) => {
    setCroppedImage1(imageUrl); // Update cropped image state
  };

  // Aspect ratio change handler
  const handleAspectRatioChange = (ratio: number, stateName: ActiveState) => {
    setAspectRatio(ratio); // Update the aspect ratio in the state
    setActiveState(stateName);
  };

  const rotateImage = (angle: number) => {
    setRotationAngle((prevAngle) => prevAngle + angle);
  };

  // const zoomImage = (zoomFactor: number) => {
  //     setZoomLevel((prevZoom) => {
  //         const newZoom = prevZoom + zoomFactor; // Adjust zoom level
  //         return newZoom >= 0.1 ? newZoom : prevZoom; // Ensure minimum zoom level
  //     });
  // };

  const handleMoveUp = () => {
    setMoveDirection({ x: 0, y: -5 });
  };

  const handleMoveDown = () => {
    setMoveDirection({ x: 0, y: 5 });
  };

  const handleMoveLeft = () => {
    setMoveDirection({ x: -5, y: 0 });
  };

  const handleMoveRight = () => {
    setMoveDirection({ x: 5, y: 0 });
  };

  function setActiveImagePath() {
    if (croppedImage && !prevImgState1) {
      setPrevImgState1(croppedImage);
    }
    if (croppedImage && !prevImgState2) {
      setPrevImgState2(croppedImage);
    }
    if (croppedImage && !prevImgState3) {
      setPrevImgState3(croppedImage);
    }
    if (croppedImage && activeState === "first") {
      setPrevImgState1(croppedImage);
    }
    if (croppedImage && activeState === "second") {
      setPrevImgState2(croppedImage);
    }
    if (croppedImage && activeState === "third") {
      setPrevImgState3(croppedImage);
    }
  }

  const handleFileNameChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setFileName(event.target.value); // Allow manual changes to the input field
  };

  useEffect(() => {
    setActiveImagePath();
  }, [croppedImage]);
  const PreviewBlock = ({
  image,
  w,
  h,
}: {
  image: string | null;
  w: string;
  h: string;
}) => (
  <div className={`relative w-${w} h-[${h}] bg-slate-400`}>
    {image && (
      <Image
        src={image}
        alt="Preview"
        fill
        className="object-cover"
      />
    )}
  </div>
);


return (
  <>
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-6xl w-full max-h-[90vh] flex flex-col bg-background space-y-4">

        {/* HEADER */}
        <DialogHeader className="pt-1">
          <DialogTitle>Upload Image</DialogTitle>
        </DialogHeader>

        {/* BODY */}
        <div className="flex-1 overflow-y-auto px-4 space-y-4">

          {/* IMAGE NAME + DESCRIPTION */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <Label htmlFor="imageName">Image Name</Label>
              <Input
                id="imageName"
                placeholder="Enter image name"
                value={fileName}
                onChange={handleFileNameChange}
              />
            </div>

            <div className="space-y-1">
              <Label htmlFor="imageDesc">Image Description</Label>
              <Input id="imageDesc" placeholder="Describe your image" />
            </div>
          </div>

          {/* CROPPER + PREVIEW */}
          <div className="flex flex-col md:flex-row gap-4">

            {/* CROPPER */}
            <div
              className="md:w-3/5 w-full flex justify-center items-center border-2 border-dashed border-gray-400 bg-gray-100"
              style={{ height: "70vh" }}
              onDrop={handleDrop}
              onDragOver={handleDragOver}
            >
              {imageSrc ? (
                <CropperImg
                  imageSrc={imageSrc}
                  onCroppedImage={handleCroppedImage}
                  aspectRatio={aspectRatio}
                  rotationAngle={rotationAngle}
                  zoomLevel={scale}
                  moveDirection={moveDirection}
                />
              ) : (
                <div className="text-center space-y-3">
                  <Label>Drag and drop an image here</Label>
                  <Button
                    variant="outline"
                    onClick={() =>
                      document.getElementById("inputImage")?.click()
                    }
                  >
                    Upload Image
                  </Button>
                  <Input
                    id="inputImage"
                    type="file"
                    accept="image/png, image/jpeg"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file && file.type.startsWith("image/")) {
                        const reader = new FileReader();
                        reader.onloadend = () => {
                          setImageSrc(reader.result as string);
                          setFileName(
                            (prev) => prev || file.name
                          );
                        };
                        reader.readAsDataURL(file);
                      }
                    }}
                  />
                </div>
              )}
            </div>

            {/* PREVIEWS */}
            <div className="md:w-2/5 w-full space-y-4">
              <h3 className="font-medium">Landscape</h3>
              <PreviewBlock image={activeState === "first" ? croppedImage : prevImgState1} w="3/5" h="100px" />

              <h3 className="font-medium">Portrait</h3>
              <PreviewBlock image={activeState === "second" ? croppedImage : prevImgState2} w="1/2" h="250px" />

              <h3 className="font-medium">Icon</h3>
              <PreviewBlock image={activeState === "third" ? croppedImage : prevImgState3} w="1/3" h="100px" />
            </div>

          </div>

          {/* TOOLS */}
          <div className="flex flex-wrap justify-between gap-2">
            <div className="flex gap-1">
              <Button variant="outline" onClick={() => handleAspectRatioChange(4 / 3, "first")}><ImageIcon /></Button>
              <Button variant="outline" onClick={() => handleAspectRatioChange(3 / 4, "second")}><FileImage /></Button>
              <Button variant="outline" onClick={() => handleAspectRatioChange(1, "third")}><Square /></Button>
            </div>

            <div className="flex gap-1">
              <Button variant="outline" onClick={() => rotateImage(90)}><RotateCw /></Button>
              <Button variant="outline" onClick={() => rotateImage(-90)}><RotateCcw /></Button>
            </div>

            <div className="flex gap-1">
              <Button variant="outline" onClick={zoomIn}><ZoomIn /></Button>
              <Button variant="outline" onClick={zoomOut}><ZoomOut /></Button>
            </div>

            <div className="flex gap-1">
              <Button variant="outline" onClick={handleMoveUp}><ArrowUp /></Button>
              <Button variant="outline" onClick={handleMoveDown}><ArrowDown /></Button>
              <Button variant="outline" onClick={handleMoveLeft}><ArrowLeft /></Button>
              <Button variant="outline" onClick={handleMoveRight}><ArrowRight /></Button>
            </div>
          </div>
        </div>

        {/* FOOTER */}
        <DialogFooter className="border-t pt-4 px-4">
          <Button onClick={handleImageSubmit}>Save</Button>
        </DialogFooter>

      </DialogContent>
    </Dialog>
  </>
);


export default memo(ImageForm);
