"use client";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogHeader,
  DialogFooter,
} from "ikoncomponents";
import React, { useState, useEffect } from "react";
import { Input } from "ikoncomponents";
import { Label } from "ikoncomponents";
import { IconTextButton, TextButton } from "ikoncomponents";
import { Plus } from "lucide-react";
import { createNewAccount } from "@/ikon/utils/api/accountService";
import { toast } from "sonner";

export interface CreateAccountModalProps {
  isOpen: boolean;
  onClose: () => void;
}
export default function CreateAccountForm({
  isOpen,
  onClose,
}: CreateAccountModalProps) {
  const [accountDetails, setAccountDetails] = useState({
    parentAccountId: null,
    organizationName: "",
    accountName: "",
  });
  useEffect(() => {
    setAccountDetails({
      parentAccountId: null,
      organizationName: "",
      accountName: "",
    });
  }, [isOpen]);

  const updateAccountName = (accountName: string) => {
    setAccountDetails((prev) => ({ ...prev, accountName }));
  };
  const updateOrganisationName = (organizationName: string) => {
    setAccountDetails((prev) => ({ ...prev, organizationName }));
  };

  const createAccount = async () => {
    const message = await createNewAccount({
      organizationName: accountDetails.organizationName,
      accountName: accountDetails.accountName,
      parentAccountId: accountDetails.parentAccountId,
    });

    if (message?.status == "success") {
      toast.success("Account created successfully !!!");
    } else {
      toast.error("There was an error in createing account ");
    }
    onClose();
  };
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-sm">
        <DialogHeader>
          <DialogTitle>Create account </DialogTitle>
        </DialogHeader>
        <form>
          <div className="col-span-5 flex flex-col gap-3">
            <Label>Account Name</Label>
            <Input
              type="text"
              value={accountDetails.accountName}
              onChange={(e) => updateAccountName(e.target.value)}
            />
            <Label>Organisation name</Label>
            <Input
              type="text"
              value={accountDetails.organizationName}
              onChange={(e) => updateOrganisationName(e.target.value)}
            />
          </div>
        </form>
        <DialogFooter className="w-full">
          <TextButton variant="default" type="button" onClick={createAccount}>
            Create
            <Plus />
          </TextButton>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
