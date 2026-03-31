import React, { useEffect, useState } from "react";

import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogHeader,
  DialogFooter,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Input,
  Label,
  IconTextButton
} from "ikoncomponents";

import { UserPlus } from "lucide-react";
import { getActiveAccountId } from "@/ikon/utils/actions/account";
import { getAvailableSoftwaresForAccount } from "@/ikon/utils/api/softwareService";
import {
  checkAccountNameAvailibility,
  inviteAccountForSoftware,
} from "@/ikon/utils/api/accountService";

import { toast } from "sonner";

const accountNameWiseIdMap = {
  QWECVBNIOP: "0d13c21e-6c88-4c61-811f-ff9726960a73",
  "Javed 4 Foundation": "3205e15b-04dd-45e8-b39a-398b99e31c9b",
  "Javed Foundation": "572d72f2-91f9-43a5-809b-78696b090d7d",
  "test 222": "72159bcf-324e-4a29-8f26-41d71e79b446",
  zxcvbnmasdfghjklqwertyuiop: "759fa106-36bc-4106-9969-2689ae0cec45",
  Keross1234: "77742287-08d8-4ac0-8899-96161930dc1b",
  "Keross 222345678": "77fe78d9-d444-4ccd-8174-4336c91ef28b",
  qwertyuio: "8565e429-afd7-48b4-a374-f53b13cf5e43",
  "Sanjib Test Company": "aea86e34-0b5d-4bf7-8a9c-048ebffea518",
  "test workspace ": "b1d450d1-4aee-47a7-8d61-5e4453079e75",
  "Platform owner": "b8bbe5c9-ad0d-4874-b563-275a86e4b818",
  "Javed 3 Foundation": "bac0f95e-30d9-46df-b4db-16ef0b97bad5",
  "Keross 1622": "e8aea5b4-4c62-4b13-ae19-af691b984592",
  "Javed  2 Foundation": "f40ded88-8d61-45cd-b904-1c762597a545",
};

export default function InviteAccountForm({ isOpen, onClose }) {
  const [accountName, setAccountName] = useState("");
  const [softwareName, setSoftwareName] = useState("");
  const [softwareMap, setSoftwareMap] = useState([]);

  useEffect(() => {
    if (!isOpen) return;

    const loadData = async () => {
      setAccountName("");
      setSoftwareName("");

      const accountId = await getActiveAccountId();
      const res = await getAvailableSoftwaresForAccount(accountId);

      if (res.status === "success") {
        setSoftwareMap(res.text);
      }
    };

    loadData();
  }, [isOpen]);

  const inviteAccountForSoftwareWrapper = async () => {
    if (!accountName.trim()) {
      return toast.error("Account name is required");
    }
    if (!softwareName) {
      return toast.error("Please select a software");
    }

    const isAvailable = await checkAccountNameAvailibility(accountName);

    if (isAvailable.status === "success") {
      return toast.error("The account name does not exist");
    }

    const accountId = accountNameWiseIdMap[accountName];

    if (!accountId) {
      return toast.error("Invalid account name");
    }

    const res = await inviteAccountForSoftware(accountId, softwareName);

    if (res.status === "success") {
      toast.success("Invitation Request Sent");
      onClose();
    } else {
      toast.error("There was an error in sending request");
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
<DialogContent
  className="max-w-sm bg-background"
  onInteractOutside={(event) => event.preventDefault()}
>
  {/* Header should be centered */}
  <DialogHeader className="text-center pt-2">
    <DialogTitle className="text-center">Invite Account</DialogTitle>
  </DialogHeader>

  {/* Body spacing same as your `description` block */}
  <div className="w-full px-4 pt-2 space-y-6">

    {/* Account Name Field */}
    <span className="block w-full space-y-2">
      <Label className="block">Enter Account Name</Label>
      <Input
        type="text"
        placeholder="Enter Account Name"
        value={accountName}
        onChange={(e) => setAccountName(e.target.value)}
        className="block w-full mt-3"
      />
    </span>

    {/* Software Select */}
    <span className="block w-full space-y-2">
      <Label className="block ">Select Software</Label>

      <Select value={softwareName} onValueChange={setSoftwareName}>
        <SelectTrigger className="block w-full mt-3  [&>svg]:hidden">
          <SelectValue placeholder="Please Select a Software" />
        </SelectTrigger>

        <SelectContent>
          {softwareMap.map((software) => (
            <SelectItem key={software.softwareId} value={software.softwareId}>
              {software.softwareName}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </span>

  </div>

  {/* Button spacing FIXED to match your openDialog modals */}
  <DialogFooter className="pt-4 flex justify-center pb-2 px-4">
    <IconTextButton onClick={inviteAccountForSoftwareWrapper}>
      Invite <UserPlus />
    </IconTextButton>
  </DialogFooter>

</DialogContent>


    </Dialog>
  );
}
