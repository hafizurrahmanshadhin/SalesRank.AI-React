import { useLocation } from "react-router";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Messageiconsvg from "@/assets/messageiconsvg";
import Bellsvg from "@/assets/bellsvg";
import { useGetUser, useLogout } from "@/hooks/auth.hook";
import { Link } from "react-router";
import SidebarTrigger from "../sidebar/sidebar-trigger";

const Navbar = () => {
  const { pathname } = useLocation();
  const pathSegments = pathname.split("/").filter(Boolean);
  const currentSection = pathSegments[pathSegments.length - 1] || "Dashboard";
  const displayTitle =
    currentSection.charAt(0).toUpperCase() +
    currentSection.slice(1).replaceAll("_", " ");

  const { mutate: logout, isPending } = useLogout();
  const { userprofile } = useGetUser();
  const fullName = `${userprofile?.first_name || ""} ${
    userprofile?.last_name || ""
  }`.trim();

  return (
    <div className="py-5 px-5">
      <div className="p-2 rounded-2xl border bg-white shadow-sm">
        <div className="flex justify-between items-center">
          <SidebarTrigger />
          {/* ✅ Dynamic Title */}
          <h1 className="text-xl font-semibold text-primary px-5">
            {displayTitle}
          </h1>

          {/* Right Section */}
          <div className="flex justify-center items-center gap-5">
            <button>
              <Messageiconsvg />
            </button>
            <button>
              <Bellsvg />
            </button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Avatar className="size-[50px] cursor-pointer">
                  <AvatarImage src="https://github.com/shadcn.png" />
                  <AvatarFallback>{fullName.charAt(0) || "U"}</AvatarFallback>
                </Avatar>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel className="flex flex-col space-y-0.5">
                  <span className="font-medium text-sm">{fullName}</span>
                  <span className="text-xs text-muted-foreground truncate">
                    {userprofile?.email}
                  </span>
                </DropdownMenuLabel>

                <DropdownMenuGroup>
                  {/* <Link to="/">
                    <DropdownMenuItem>Home</DropdownMenuItem>
                  </Link> */}
                  <Link to="/dashboard/setting">
                    <DropdownMenuItem>Profile</DropdownMenuItem>
                  </Link>
                </DropdownMenuGroup>

                <DropdownMenuItem onClick={() => logout()} disabled={isPending}>
                  {isPending ? "Logging out..." : "Logout"}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
