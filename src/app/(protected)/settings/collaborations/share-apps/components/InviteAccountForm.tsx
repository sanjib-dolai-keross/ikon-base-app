import React, { useEffect, useState } from "react";

import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogHeader,
  DialogFooter,
} from "ikoncomponents";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "ikoncomponents";
import { Input } from "ikoncomponents";
import { Label } from "ikoncomponents";
import { IconTextButton } from "ikoncomponents";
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
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const getInnitialTableData = async () => {
      console.log("inside app diaplay page");
      setIsLoading(true);
      setSoftwareName("");
      setAccountName("");
      const accountId = await getActiveAccountId();

      const res = await getAvailableSoftwaresForAccount(accountId);
      if (res.status == "success") {
        setSoftwareMap(res.text);
      }
      console.log(res);
      setIsLoading(false);
    };
    getInnitialTableData();
  }, [isOpen]);

  const inviteAccountForSoftwareWrapper = async () => {
    const isAvailable = await checkAccountNameAvailibility(accountName);
    console.log(isAvailable);
    if (isAvailable.status == "success") {
      toast.error("The account name does not exist");
      return;
    }
    const accountId = accountNameWiseIdMap[accountName];
    const res = await inviteAccountForSoftware(accountId, softwareName);
    if (res.status == "success") {
      toast.success("Invitation Request Sent");
    } else {
      toast.error("There was an error in sending request");
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent
        className="max-w-sm"
        onInteractOutside={(event) => {
          event.preventDefault();
        }}
      >
        <DialogHeader>
          <DialogTitle>Invite Account</DialogTitle>
        </DialogHeader>
        <form>
          <div className="mt-3 gap-2 grid">
            <Label>Account Name</Label>
            <Input
              type="text"
              placeholder="Enter Account Name"
              value={accountName}
              onChange={(e) => setAccountName(e.target.value)}
              required
            />
          </div>
          <div className="mt-3 gap-2">
            <Select
              value={softwareName}
              onValueChange={(value) => setSoftwareName(value)}
            >
              <SelectTrigger className="selectTag w-full">
                <SelectValue placeholder="Please Select a Software" />
              </SelectTrigger>
              <SelectContent>
                {/* <SelectItem value="default">Select Dataset</SelectItem> */}
                {softwareMap.map((software) => (
                  <SelectItem
                    key={software.softwareId}
                    value={software.softwareId}
                  >
                    {software.softwareName}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </form>
        <DialogFooter>
          <IconTextButton variant={"default"} onClick={inviteAccountForSoftwareWrapper}>
            Invite <UserPlus></UserPlus>
          </IconTextButton>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
