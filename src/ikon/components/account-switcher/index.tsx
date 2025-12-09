"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/shadcn/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/shadcn/ui/dropdown-menu";
import { SidebarMenuButton, useSidebar } from "@/shadcn/ui/sidebar";
import { AccountTreeProps } from "@/ikon/utils/actions/account/type";
import { ChevronsUpDown } from "lucide-react";
import { useEffect, useState } from "react";
import { getActiveAccountId } from "@/ikon/utils/actions/account";
import { useDialog } from "@/ikon/components/alert-dialog/dialog-context";
import { URL_PREFIX } from "@/ikon/utils/config/const";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { getMyAccount } from "@/ikon/utils/api/accountService";
import { cn } from "@/shadcn/lib/utils";

export default function AccountSwitcher({
  accounts,
}: {
  accounts: AccountTreeProps[];
}) {
  console.log("AccountSwitcher");
  const router = useRouter();
  const { isMobile } = useSidebar();
  const { openDialog } = useDialog();
  const [activeAccount, setActiveAccount] = useState("");

  const getAccountDetails = async () => {
    const currentAccountId = await getActiveAccountId();
    // const hasMatch = accounts.some(
    //   (item) => item.accountId === currentAccountId
    // );

    // if (hasMatch) {
    //   const filtered = accounts.filter(
    //     (item) => item.accountId !== currentAccountId
    //   );

    // primaryaccout details needed here
    // const currAccountDetails = await getMyAccount();
    // if (currAccountDetails.status == "success") {
    //   accounts.unshift(currAccountDetails.text);
    // }
    setActiveAccount(currentAccountId);
    // }

    // setActiveAccount(account);
  };

  useEffect(() => {
    getAccountDetails();
  }, [accounts]);

  const handleSwitchToAccount = async (accountId: string) => {
    openDialog({
      title: "Warning",
      // icon:List,
      description: "Are you sure you want to switch account? ",
      confirmText: "Yes",
      cancelText: "No",
      onConfirm: () => {
        onConfirmSwitch(accountId);
      },
    });
  };

  const onConfirmSwitch = async (accountId: string) => {
    console.log("switch account function call" + accountId);
    try {
      const response = await fetch(
        `${process.env.NEXT_BASE_PATH}/api/auth/switchaccount`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ accountId: accountId }),
        }
      );

      // const result = await response.json();

      if (response.ok) {
        console.log("success");
        toast.success(
          "Account switched successfully ! Redirecting you to home page ..."
        );

        router.push("/home/");
        router.refresh();
      } else {
        toast.error("There was an error in switching account.");

        console.log(response.statusText || "Login failed.");
      }
    } catch (error) {
      toast.error("There was an error in switching account.");
      console.log("Error connecting to the server.");
    }
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <SidebarMenuButton
          size="lg"
          className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground md:h-8 md:p-0"
        >
          <div className="flex aspect-square size-8 items-center justify-center rounded-lg">
            <Avatar className="h-8 w-8 rounded-lg">
              <AvatarImage
                src={`${URL_PREFIX}/assets/images/dark/symble-keross.png`}
                alt={activeAccount?.accountName}
              />
              <AvatarFallback className="rounded-lg">
                {activeAccount?.accountName?.substring(0, 1)}
              </AvatarFallback>
            </Avatar>
          </div>
          <div className="grid flex-1 text-left text-sm leading-tight">
            <span className="truncate font-semibold">
              {activeAccount?.accountName}
            </span>
            <span className="truncate text-xs">
              {activeAccount?.accountName}
            </span>
          </div>
          <ChevronsUpDown className="ml-auto" />
        </SidebarMenuButton>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        className="w-[--radix-dropdown-menu-trigger-width] min-w-56 rounded-lg"
        align="start"
        side={isMobile ? "bottom" : "right"}
        sideOffset={4}
      >
        <DropdownMenuLabel className="text-xs text-muted-foreground">
          Accounts
        </DropdownMenuLabel>
        {accounts
          // .filter((account) => account.requestStatus === "Accepted")
          .map((account, index) => {
            const isActive = account.accountId === activeAccount;
            return (
              <DropdownMenuItem
                key={account.accountId}
                // className="gap-2 p-2"
                // onClick={() => handleSwitchToAccount(account.accountId)}
                // disabled={isActive}
                onClick={
                  isActive
                    ? () => {
                        toast.success(
                          "You are already in " +
                            account.accountName +
                            " account"
                        );
                      } // No action when it's the active one
                    : () => handleSwitchToAccount(account.accountId)
                }
                className={cn("gap-2 p-2", isActive && "bg-accent")}
              >
                <div className="flex size-6 items-center justify-center rounded-sm border">
                  <Avatar className="h-6 w-6 rounded-lg">
                    <AvatarImage
                      src={`${URL_PREFIX}/assets/images/dark/symble-keross.png`}
                      alt={activeAccount?.accountName}
                    />
                    <AvatarFallback className="rounded-lg">
                      {activeAccount?.accountName?.substring(0, 1)}
                    </AvatarFallback>
                  </Avatar>
                </div>
                {account.accountName}
              </DropdownMenuItem>
            );
          })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
