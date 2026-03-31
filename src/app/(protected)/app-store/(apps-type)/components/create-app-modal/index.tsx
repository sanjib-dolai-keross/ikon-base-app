"use client";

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
  IconTextButton,
} from "ikoncomponents";
import { Save } from "lucide-react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";


export const CreateAppSchema = z.object({
  appName: z.string().min(1, "App Name is required"),
  appVersion: z.string().min(1, "App Version is required"),
  appCategory: z.string().min(1, "Category is required"),
  appDescription: z.string().min(1, "Description is required"),
  appLink: z.string().optional(),
price: z.coerce.number().optional(),
  appIcon: z.string().optional(),
});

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
      resolver: zodResolver(CreateAppSchema),
      defaultValues: initialFormData,
  });

  const [isLoading, setIsLoading] = useState(true);
  const [appLogoModalOpen, setAppLogoModalOpen] = useState(false);
  const [appLogoResourceId, setAppLogoResourceId] = useState("");
  const [videoResourceId, setVideoResourceId] = useState<string | null>(null);

  /* ---------------- PREFILL WHEN EDITING ---------------- */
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

  /* ---------------- SAVE APP ---------------- */
  const saveAppDetails = async () => {
    const formData = form.getValues();
    const accountId = await getActiveAccountId();

    const payload: any = {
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
      payload.softwareId = softwareId;
      const msg = await editSoftware(payload);
      msg?.status === "success"
        ? toast.success("App edited successfully!")
        : toast.error("Error editing app");
    } else {
      const msg = await creatSoftwareFromData(payload);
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
      <DialogContent className="max-w-3xl w-full max-h-[85vh] flex flex-col bg-background  space-y-4">

          {/* HEADER */}
          <DialogHeader className="text-center pt-1">
            <DialogTitle className="text-center">
              {isCalledfromEdit ? "Edit App" : "Create App"}
            </DialogTitle>
          </DialogHeader>

          {/* FORM BODY */}
          <div className="flex-1 overflow-y-auto px-4 space-y-6">
            {isLoading ? (
              <div className="h-[40vh] flex items-center justify-center">
                <Loading />
              </div>
            ) : (
              <FormProvider {...form}>
                <form className="space-y-6">
                  {/* ROW 1 */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 ">
                    <FormInput
                      name="appName"
                      label="App Name *"
                      control={form.control}
                      className="bg-background"
                      placeholder="Enter App Name"
                    />
                    <FormInput
                      name="appVersion"
                      label="App Version *"
                      control={form.control}
                       className="bg-background"
                      placeholder="Enter App Version"
                    />
                  </div>

                  {/* ROW 2 */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-background"> 
                    <div className="space-y-1  bg-background">
                      <Label>Category *</Label>
                      <Select
                        value={form.watch("appCategory")}
                        onValueChange={(v) => form.setValue("appCategory", v)}
                      >
                        
                        <SelectTrigger className="w-full bg-background">
                          <SelectValue placeholder="Select category  bg-background" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="engineering">Engineering</SelectItem>
                          <SelectItem value="consulting">Consulting</SelectItem>
                        </SelectContent>
                      </Select>
                      {form.formState.errors.appCategory && (
  <p className="text-sm text-destructive">
    {form.formState.errors.appCategory.message}
  </p>
)}

                    </div>

                    <FormInput
                      name="appLink"
                      label="App Link"
                      control={form.control}
                       className="bg-background"
                      placeholder="Enter App Link"
                    />
                  </div>

                  {/* DESCRIPTION */}
                  <div className="space-y-1">
                    <Label>Description *</Label>
                    <Textarea
                      {...form.register("appDescription")}
                      className="min-h-[100px] "
                    />
                      {form.formState.errors.appDescription && (
    <p className="text-sm text-destructive">
      {form.formState.errors.appDescription.message}
    </p>
  )}
                  </div>
                </form>
              </FormProvider>
            )}
          </div>

          {/* FOOTER — CONSISTENT BUTTON */}
          <DialogFooter className="pt-4 border-t border-border px-2">
<IconTextButton onClick={form.handleSubmit(saveAppDetails)}>
              <Save /> {isCalledfromEdit ? "Update" : "Save"}
            </IconTextButton>
          </DialogFooter>

        </DialogContent>
      </Dialog>

      {/* APP LOGO MODAL */}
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
