"use client";

import { useEffect, useState } from "react";
import { Button } from "@/shadcn/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shadcn/ui/dialog";
import { Input } from "@/shadcn/ui/input";
import { Label } from "@/shadcn/ui/label";
import { ConnectorConfigRequest } from "@/app/(protected)/settings/connectors/utils/types/request";
import { ConnectorConfig } from "@/app/(protected)/settings/connectors/utils/types/reponse";

export interface ConnectorConfigFormProps {
  readonly open: boolean;
  readonly title: string;
  readonly description: string;
  readonly mode: "create" | "edit";
  readonly config?: ConnectorConfig;
  readonly isSaving: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly onSubmit: (request: ConnectorConfigRequest) => Promise<void>;
}

const blankForm: ConnectorConfigRequest = {
  sourceApplication: "",
  sourceModule: "",
  endpointUrl: "",
  httpMethod: "GET",
  isExternal: false,
};

export default function ConnectorConfigForm({
  open,
  title,
  description,
  config,
  mode,
  isSaving,
  onOpenChange,
  onSubmit,
}: ConnectorConfigFormProps) {
  const [form, setForm] = useState<ConnectorConfigRequest>(blankForm);

  useEffect(() => {
    if (open) {
      if (config) {
        setForm({
          sourceApplication: config.sourceApplication ?? "",
          sourceModule: config.sourceModule ?? "",
          endpointUrl: config.endpointUrl ?? "",
          httpMethod: config.httpMethod ?? "GET",
          isExternal: config.isExternal ?? false,
          transportProtocol: config.transportProtocol,
          dataRootPath: config.dataRootPath,
          paginationConfig: config.paginationConfig,
          authConfig: config.authConfig ? (config.authConfig as any) : undefined,
          fieldMappings: config.fieldMappings?.map((mapping) => ({
            destinationField: mapping.destinationField,
            spelExpression: mapping.spelExpression,
          })),
        });
      } else {
        setForm(blankForm);
      }
    } else {
      setForm(blankForm);
    }
  }, [config, open]);

  const handleFieldChange = (field: keyof ConnectorConfigRequest, value: string | boolean) => {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const handleSubmit = async () => {
    await onSubmit(form);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>

        <div className="grid gap-4 py-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="sourceApplication">Source Application</Label>
            <Input
              id="sourceApplication"
              value={form.sourceApplication}
              onChange={(event) => handleFieldChange("sourceApplication", event.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="sourceModule">Source Module</Label>
            <Input
              id="sourceModule"
              value={form.sourceModule}
              onChange={(event) => handleFieldChange("sourceModule", event.target.value)}
            />
          </div>
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="endpointUrl">Endpoint URL</Label>
            <Input
              id="endpointUrl"
              value={form.endpointUrl}
              onChange={(event) => handleFieldChange("endpointUrl", event.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="httpMethod">HTTP Method</Label>
            <Input
              id="httpMethod"
              value={form.httpMethod || "GET"}
              onChange={(event) => handleFieldChange("httpMethod", event.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="isExternal">External Connector</Label>
            <div className="flex items-center gap-3">
              <Input
                id="isExternal"
                type="checkbox"
                checked={form.isExternal ?? false}
                onChange={(event) => handleFieldChange("isExternal", event.target.checked)}
              />
              <span className="text-sm text-muted-foreground">Enable external connector behaviour</span>
            </div>
          </div>
        </div>

        <DialogFooter className="flex flex-col gap-3 sm:flex-row sm:justify-end">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button disabled={isSaving} onClick={handleSubmit}>
            {(() => {
              if (isSaving) {
                return mode === "create" ? "Creating…" : "Saving…";
              }
              return mode === "create" ? "Create config" : "Save changes";
            })()}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
