import React, { useRef } from "react";
import { IconButtonWithTooltip } from "ikoncomponents";
import { Upload } from "lucide-react";
import { Input } from "ikoncomponents";

function FileInput({
  tooltipContent,
  fileNamePlaceholder,
  fileName,
  onFileNameChange,
  ...props
}: any) {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <div className="flex">
      {/* hidden file input */}
      <Input
        type="file"
        className="hidden"
        {...props}
        ref={inputRef}
      />

      {/* visible filename input */}
      <Input
        className="rounded-e-none"
        placeholder={fileNamePlaceholder}
        value={fileName ?? ""}
        onChange={onFileNameChange}
        readOnly={!onFileNameChange}   // ⭐ IMPORTANT
      />

      <IconButtonWithTooltip
        type="button"
        tooltipContent={tooltipContent || "Browse File"}
        onClick={() => inputRef.current?.click()}
        className="border-s-0 rounded-s-none"
      >
        <Upload />
      </IconButtonWithTooltip>
    </div>
  );
}


export default FileInput;
