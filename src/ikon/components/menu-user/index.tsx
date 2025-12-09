import { Avatar, AvatarFallback, AvatarImage } from "@/shadcn/ui/avatar";
import { getProfileData } from "@/ikon/utils/actions/auth";
import { getSrcFromBase64String } from "@/ikon/utils/actions/common/utils";
import { URL_PREFIX } from "@/ikon/utils/config/const";
import { getMyAccount } from "@/ikon/utils/api/accountService";

export default async function MenuUser() {
  console.log("inside MenuUser");
  const user = await getProfileData();
  let account = "";
  const message = await getMyAccount();
  if (message.status == "success") {
    account = message.text?.accountName;
    // setCurrentAccount(message.text.accountName);
  }

  return (
    <div className='flex flex-col'>
      <div className='flex gap-2'>
        <Avatar className='h-8 w-8 rounded-full'>
          <AvatarImage
            src={
              user?.userThumbnail
                ? getSrcFromBase64String(user?.userThumbnail)
                : `${URL_PREFIX}/assets/images/default-profile-pic.svg`
            }
            alt={user.userName}
          />
          <AvatarFallback className='rounded-lg'>{user?.userName?.match(/\b([A-Z])/g)?.join("")}</AvatarFallback>
        </Avatar>
        <div className='grid flex-1 text-left text-sm leading-tight'>
          <span className='truncate font-semibold'>{user.userName}</span>
          <span className='truncate text-xs'>{user.userEmail}</span>
        </div>
      </div>
      <div className='flex justify-center font-semibold pt-1'> {account}</div>
    </div>
  );
}
