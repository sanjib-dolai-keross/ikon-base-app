// "use client";

import React, { useEffect, useState } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { toast } from "sonner";

import {
  editSoftware,
  getSoftwareDetailsFromSoftwareId,
} from "@/ikon/utils/api/softwareService";

import { creatSoftwareFromData } from "@/app/(protected)/app-store/(apps-type)/components/data/create-app-data";
import { getActiveAccountId } from "@/ikon/utils/actions/account";

import Loading from "@/app/(protected)/app-store/(apps-type)/loading";
import AppLogoComponent from "@/app/(protected)/app-store/(apps-type)/components/app-logo-modal";

import {
  Button,
  Card,
  CardContent,
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  FormInput,
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Textarea,
  TextButton,
} from "ikoncomponents";

/* ---------------- TYPES ---------------- */

interface AppFormData {
  appName: string;
  appVersion: string;
  appCategory: string;
  appLink?: string;
  appStatus: string;
  accessibility: string;
  appOwner: string;
  price?: number;
  appDescription: string;
  appIcon: string;
}

/* ---------------- DEFAULT VALUES ---------------- */

const initialFormData: AppFormData = {
  appName: "",
  appVersion: "",
  appCategory: "engineering",
  appLink: "",
  appStatus: "UNDER_DEVELOPMENT",
  accessibility: "PUBLIC",
  appOwner: "keross",
  price: 0,
  appDescription: "",
  appIcon: "",
};

export default function CreateAppModal({
  open,
  onClose,
  isCalledfromEdit,
  softwareId,
}: {
  open: boolean;
  onClose: (state: boolean) => void;
  isCalledfromEdit?: boolean;
  softwareId?: string;
}) {
  const form = useForm<AppFormData>({
    defaultValues: initialFormData,
  });

  const [isLoading, setIsLoading] = useState(true);
  const [appLogoModalOpen, setAppLogoModalOpen] = useState(false);
  const [appLogoResourceId, setAppLogoResourceId] = useState("");
  const [videoResourceId, setVideoResourceId] = useState<string | null>(null);

  /* ---------------- PREFILL EDIT ---------------- */

  useEffect(() => {
    const fetchEdit = async () => {
      if (!open) return;

      setIsLoading(true);

      if (isCalledfromEdit && softwareId) {
        const res = await getSoftwareDetailsFromSoftwareId(softwareId);

        if (res?.status === "success") {
          const editData: AppFormData = {
            appName: res.text?.softwareName || "",
            appVersion: res.text?.softwareVersion || "",
            appCategory: res.text?.softwareCategory || "engineering",
            appLink: res.text?.link || "",
            appStatus: res.text?.softwareStatus || "UNDER_DEVELOPMENT",
            accessibility: res.text?.softwareVisibility || "PUBLIC",
            appOwner: "keross",
            price: res.text?.price || 0,
            appDescription: res.text?.softwareDescription || "",
            appIcon: res.text?.icon || "",
          };

          form.reset(editData);
          setAppLogoResourceId(res.text?.logoResourceId || "");
          setVideoResourceId(res.text?.videoResources?.[0] || null);
        }
      } else {
        form.reset(initialFormData);
        setAppLogoResourceId("");
        setVideoResourceId(null);
      }

      setIsLoading(false);
    };

    fetchEdit();
  }, [open, isCalledfromEdit, softwareId, form]);

  /* ---------------- SAVE ---------------- */

  const saveAppDetails = async () => {
    const formData = form.getValues();
    const accountId = await getActiveAccountId();

    const softwareData: any = {
      softwareName: formData.appName,
      displayName: formData.appName,
      repoName: formData.appName.replace(/\s+/g, "") + "_repoName",
      category: formData.appCategory,
      softwareDescription: formData.appDescription,
      softwareVersion: formData.appVersion,
      softwareStatus: formData.appStatus,
      softwareVisibility: formData.accessibility,
      softwareOwner: accountId,
      softwareDeveloper: accountId,
      softwareManager: accountId,
      price: formData.price,
      currency: "USD",
      logoResourceId: appLogoResourceId,
      icon: formData.appIcon,
      videoResources: [videoResourceId],
      link: formData.appLink,
    };

    if (isCalledfromEdit) {
      softwareData.softwareId = softwareId;
      const msg = await editSoftware(softwareData);

      msg?.status === "success"
        ? toast.success("App edited successfully!")
        : toast.error("Error editing app");
    } else {
      const msg = await creatSoftwareFromData(softwareData);

      msg?.status === "success"
        ? toast.success("App created successfully!")
        : toast.error("Error creating app");
    }

    onClose(false);
  };

  /* ---------------- UI ---------------- */

  return (
    <>
      <Dialog open={open} onOpenChange={onClose}>
     <DialogContent className="max-w-4xl">

  <div className="p-6 space-y-6">

    <DialogHeader>
      <DialogTitle>{isCalledfromEdit ? "Edit App" : "Create App"}</DialogTitle>
    </DialogHeader>

    {isLoading ? (
      <div className="h-[40vh] flex items-center justify-center">
        <Loading />
      </div>
    ) : (
      <div className="space-y-6 max-h-[60vh] overflow-y-auto pr-2">

        <FormProvider {...form}>
          <form className="space-y-6">

            {/* Row 1 */}
            <div className="grid md:grid-cols-2 gap-6">
              <FormInput name="appName" label="App Name *" control={form.control} />
              <FormInput name="appVersion" label="App Version *" control={form.control} />
            </div>

            {/* Row 2 */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <Label>Category</Label>
                <Select
                  value={form.watch("appCategory")}
                  onValueChange={(v) => form.setValue("appCategory", v)}
                >
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="engineering">Engineering</SelectItem>
                    <SelectItem value="consulting">Consulting</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <FormInput name="appLink" label="App Link" control={form.control} />
            </div>

            {/* Description */}
            <div className="flex flex-col gap-2">
              <Label>Description</Label>
              <Textarea {...form.register("appDescription")} className="min-h-[120px]" />
            </div>

          </form>
        </FormProvider>

      </div>
    )}

    <DialogFooter>
      <TextButton onClick={saveAppDetails}>Save</TextButton>
    </DialogFooter>

  </div>
</DialogContent>

      </Dialog>

      <AppLogoComponent
        isAppLogoDialogOpen={appLogoModalOpen}
        onCloseAppLogoDialog={() => setAppLogoModalOpen(false)}
        onAppIconSelection={(k, v) => form.setValue(k as any, v)}
        selectedIcon={form.watch("appIcon")}
        setAppLogoResourceId={setAppLogoResourceId}
        setVideoResourceId={setVideoResourceId}
        videoResourceId={videoResourceId}
      />
    </>
  );
}
