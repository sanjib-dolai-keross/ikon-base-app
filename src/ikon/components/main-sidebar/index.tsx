import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/shadcn/ui/sidebar";
import {
  BrainCircuit,
  BrainCog,
  ChartPie,
  Code,
  Cpu,
  Dock,
  DollarSign,
  FileText,
  Headset,
  List,
} from "lucide-react";
import * as LucideIcons from "lucide-react";
type LucideIconName = keyof typeof LucideIcons;
import Link from "next/link";
import AccountSwitcher from "@/ikon/components/account-switcher";
import { getCurrentAppName } from "@/ikon/utils/actions/software";
import { getAccount, getActiveAccountId } from "@/ikon/utils/actions/account";
import {
  getAllSoftwaresManagedByMe,
  getAllSubscribedSoftwaresForClient,
} from "@/ikon/utils/api/softwareSubscriptionService";
import {
  getAccessibleSoftwareForUser,
  getAvailableSoftwaresForAccount,
} from "@/ikon/utils/api/softwareService";
import { fetchAllInvitationRequestsForUser } from "@/ikon/utils/api/userInvitationService";
import { getMemberAccountsForUser } from "@/ikon/utils/api/userService";
import Icon from "@/ikon/components/icon";
import { RenderAppSidebar } from "../app-sidebar";
import { SidebarUser } from "../sidebar-user";
import TopMenuUser from "../top-menu-user";
import SidebarDialogButtons from "../main-sidebar-footer";

// const navManu = [
//   {
//     title: "Sales CRM",
//     href: "sales-crm",
//     icon: DollarSign,
//     isActive: false,
//   },
//   {
//     title: "Project Management",
//     href: "project-management",
//     icon: List,
//     isActive: false,
//   },
//   {
//     title: "Document Management",
//     href: "document-management",
//     icon: FileText,
//     isActive: false,
//   },
//   {
//     title: "SSD ",
//     href: "ssd",
//     icon: ChartPie,
//     isActive: false,
//   },
//   {
//     title: "AI ML Workbench",
//     href: "ai-ml-workbench",
//     icon: BrainCog,
//     isActive: false,
//   },
//   {
//     title: "Customer Support",
//     href: "customer-support",
//     icon: Headset,
//     isActive: false,
//   },
//   {
//     title: "Tender Management",
//     href: "tender-management",
//     icon: Dock,
//     isActive: false,
//   },
//   {
//     title: "AI Workforce",
//     href: "ai-workforce",
//     icon: Cpu,
//     isActive: false,
//   },
//   {
//     title: "CCC",
//     href: "ccc",
//     icon: Code,
//     isActive: false,
//   },
// ];

// interface MainSideBarProps extends React.ComponentProps<typeof Sidebar> {
//     appName: string;
// }
export default async function MainSideBar({
  ...props
}: React.ComponentProps<typeof Sidebar>) {
  console.log("MainSideBar");

  //const appName = await getCurrentAppName()
  const accountId = await getActiveAccountId();
  const res = await getAvailableSoftwaresForAccount(accountId);
  const userAccessibleApps = await getAccessibleSoftwareForUser();
  let combinedData = [];
  if (res.status == "success") {
    combinedData = res.text.map((software) => {
      const visibilityInfo = userAccessibleApps.text.find(
        (v) => v.softwareId === software.softwareId
      );
      return {
        ...software,
        visible: visibilityInfo?.visible ?? false,
        defaultSoftware: visibilityInfo?.defaultSoftware ?? false,
      };
    });
  }

  let navMenu = [];
  if (res.status == "success") {
    // navMenu = res.text;
    navMenu = combinedData;
  }
  const response = await getMemberAccountsForUser();
  let accounts = [];
  console.log("getMemberAccountsForUser");
  console.log(response);
  if (response.status == "success") {
    accounts = response.text;
  }

  return (
    <>
      <Sidebar
        collapsible="icon"
        {...props}
        className="!w-[calc(var(--sidebar-width-icon)_+_1px)] border-r"
      >
        <SidebarHeader className="border-b">
          <SidebarMenu className="justify-center h-9">
            <SidebarMenuItem>
              <AccountSwitcher accounts={accounts} />
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupContent className="px-1.5 md:px-0">
              <SidebarMenu>
                <SidebarMenuItem key={"Home"}>
                  <SidebarMenuButton
                    tooltip={{
                      children: "Home",
                      hidden: false,
                    }}
                    // isActive={appName === item.href}
                    className="px-2.5 md:px-2"
                    asChild
                  >
                    <Link href="/home/">
                      <LucideIcons.House />
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem key={"Settings"}>
                  <SidebarMenuButton
                    tooltip={{
                      children: "Settings",
                      hidden: false,
                    }}
                    // isActive={appName === item.href}
                    className="px-2.5 md:px-2"
                    asChild
                  >
                    <Link href="/setting/profile/">
                      <LucideIcons.Star />
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>

              {/* <SidebarMenu>
              {navMenu
                .filter((item) => item.visible)
                .map((item) => {
                  // const Icon = item.icon
                  //   ? (LucideIcons as any)[item.icon]
                  //   : LucideIcons.List;
                  return (
                    <SidebarMenuItem key={item.softwareName}>
                      <SidebarMenuButton
                        tooltip={{
                          children: item.softwareName,
                          hidden: false,
                        }}
                        // isActive={appName === item.href}
                        className="px-2.5 md:px-2"
                        asChild
                      >
                       
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
            </SidebarMenu> */}
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <SidebarMenu>
            <SidebarDialogButtons />
            {/* <SidebarMenuItem key={"Last visited"}>
              <SidebarMenuButton
                tooltip={{
                  children: "Last Visited",
                  hidden: false,
                }}
                className="px-2.5 md:px-2"
                asChild
               
              >
                <LucideIcons.Clock />
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem key={"Favorites"}>
              <SidebarMenuButton
                tooltip={{
                  children: "Favourites",
                  hidden: false,
                }}
                className="px-2.5 md:px-2"
                asChild
              >
                <LucideIcons.Heart />
              </SidebarMenuButton>
            </SidebarMenuItem>

            <SidebarMenuItem
              key={"More Options"}
              className="pb-2 flex justify-center "
            >
              <TopMenuUser />
            </SidebarMenuItem> */}
            <SidebarMenuItem
              key={"More Options"}
              className="pb-2 flex justify-center"
            >
              <TopMenuUser />
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      {/* <RenderAppSidebar menuItems={navMenu} /> */}
    </>
  );
}

// import {
//   Sidebar,
//   SidebarContent,
//   SidebarFooter,
//   SidebarGroup,
//   SidebarGroupContent,
//   SidebarHeader,
//   SidebarMenu,
//   SidebarMenuButton,
//   SidebarMenuItem,
// } from "@/shadcn/ui/sidebar";
// import {
//   BrainCircuit,
//   BrainCog,
//   ChartPie,
//   Code,
//   Cpu,
//   Dock,
//   DollarSign,
//   FileText,
//   Headset,
//   List,
// } from "lucide-react";
// import Link from "next/link";
// import AccountSwitcher from "@/ikon/components/account-switcher";
// import { getCurrentAppName } from "@/ikon/utils/actions/software";
// import { getAccount, getActiveAccountId } from "@/ikon/utils/actions/account";
// import { getAllSubscribedSoftwaresForClient } from "@/ikon/utils/api/softwareSubscriptionService";

// const navManu = [
//   {
//     title: "Sales CRM",
//     href: "sales-crm",
//     icon: DollarSign,
//     isActive: false,
//   },
//   {
//     title: "Project Management",
//     href: "project-management",
//     icon: List,
//     isActive: false,
//   },
//   {
//     title: "Document Management",
//     href: "document-management",
//     icon: FileText,
//     isActive: false,
//   },
//   {
//     title: "SSD ",
//     href: "ssd",
//     icon: ChartPie,
//     isActive: false,
//   },
//   {
//     title: "AI ML Workbench",
//     href: "ai-ml-workbench",
//     icon: BrainCog,
//     isActive: false,
//   },
//   {
//     title: "Customer Support",
//     href: "customer-support",
//     icon: Headset,
//     isActive: false,
//   },
//   {
//     title: "Tender Management",
//     href: "tender-management",
//     icon: Dock,
//     isActive: false,
//   },
//   {
//     title: "AI Workforce",
//     href: "ai-workforce",
//     icon: Cpu,
//     isActive: false,
//   },
//   {
//     title: "CCC",
//     href: "ccc",
//     icon: Code,
//     isActive: false,
//   },
// ];
// // interface MainSideBarProps extends React.ComponentProps<typeof Sidebar> {
// //     appName: string;
// // }
// export default async function MainSideBar({
//   ...props
// }: React.ComponentProps<typeof Sidebar>) {
//   //const appName = await getCurrentAppName()
//   const accountId = await getActiveAccountId();
//   // const subscribedApps = await getAllSubscribedSoftwaresForClient({ accountId })

//   const res = await getAllSubscribedSoftwaresForClient(accountId);
//   let navMenu = [];
//   if (res.status == "success") {
//     navMenu = res.text;
//   }
//   const account = await getAccount();
//   const accounts = [account];
//   return (
//     <Sidebar
//       collapsible="icon"
//       {...props}
//       className="!w-[calc(var(--sidebar-width-icon)_+_1px)] border-r"
//     >
//       <SidebarHeader className="border-b">
//         <SidebarMenu className="justify-center h-9">
//           <SidebarMenuItem>
//             <AccountSwitcher accounts={accounts} />
//           </SidebarMenuItem>
//         </SidebarMenu>
//       </SidebarHeader>
//       <SidebarContent>
//         <SidebarGroup>
//           <SidebarGroupContent className="px-1.5 md:px-0">
//             <SidebarMenu>
//               {navMenu.map((item) => (
//                 <SidebarMenuItem key={item.title}>
//                   <SidebarMenuButton
//                     tooltip={{
//                       children: item.title,
//                       hidden: false,
//                     }}
//                     // isActive={appName === item.href}
//                     className="px-2.5 md:px-2"
//                     asChild
//                   >
//                     <Link href={"/" + item.href}>

//                       <List />
//                       <span>{item.title}</span>
//                     </Link>
//                   </SidebarMenuButton>
//                 </SidebarMenuItem>
//               ))}
//             </SidebarMenu>
//           </SidebarGroupContent>
//         </SidebarGroup>
//       </SidebarContent>
//       {/* <SidebarFooter>
//         <SidebarMenu>
//           <SidebarMenuItem>
//             <SidebarUser />
//           </SidebarMenuItem>
//         </SidebarMenu>
//       </SidebarFooter> */}
//     </Sidebar>
//   );
// }
