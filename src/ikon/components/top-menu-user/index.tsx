import { Avatar, AvatarFallback, AvatarImage } from "@/shadcn/ui/avatar";
import { Button } from "@/shadcn/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/shadcn/ui/dropdown-menu";
import { getProfileData } from "@/ikon/utils/actions/auth";
import UserDropdownMenu from "@/ikon/components/user-dropdown-menu";
import { getSrcFromBase64String } from "@/ikon/utils/actions/common/utils";
import { URL_PREFIX } from "@/ikon/utils/config/const";
import { getFileResourcePlatform } from "@/ikon/utils/api/file-upload";
import * as LucideIcons from "lucide-react";
type LucideIconName = keyof typeof LucideIcons;
export default async function TopMenuUser() {
  // const user = await getProfileData();
  // console.log("user");

  // console.log(user);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <LucideIcons.Ellipsis />
        {/* <Button variant="outline" size="icon" className="rounded-full">
          <Avatar className="rounded-full text-foreground">
            <AvatarImage
              src={
                user?.userName
                  ? getSrcFromBase64String(user?.userThumbnail)
                  : `${URL_PREFIX}/assets/images/default-profile-pic.svg`
              }
              alt={user.userName}
            />
            <AvatarFallback className="rounded-lg">
              {user?.userName?.match(/\b([A-Z])/g)?.join("")}
            </AvatarFallback>
          </Avatar>
        </Button> */}
      </DropdownMenuTrigger>
      <DropdownMenuContent
        className="w-[--radix-dropdown-menu-trigger-width] min-w-56 rounded-lg mx-12 bottom-0 absolute"
        sideOffset={4}
        side="left"
      >
        <UserDropdownMenu />
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
