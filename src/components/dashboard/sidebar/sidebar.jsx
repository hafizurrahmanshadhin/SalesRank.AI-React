import {
  Sidebar as CnSidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import logo from "@/assets/logo.png";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useEffect, useMemo } from "react";
import { Link, NavLink, useLocation } from "react-router";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Calendar, Home, Inbox, LogOutIcon, UserIcon } from "lucide-react";

// All menu items
const allItems = [
  {
    title: "Candidates",
    url: "hiring_company",
    icon: Home,
    roles: ["hiring_company"],
  },
  {
    title: "Inbox",
    url: "inbox",
    icon: Inbox,
    roles: ["hiring_company"],
  },
  {
    title: "Calendar",
    url: "calender",
    icon: Calendar,
    roles: ["hiring_company"],
  },
  {
    title: "Onboarding",
    url: "onboarding",
    icon: UserIcon,
    roles: ["hiring_company"],
  },
  {
    title: "Setting",
    url: "setting",
    icon: UserIcon,
    roles: ["hiring_company"],
  },
  {
    title: "dashboard",
    url: "candidate",
    icon: UserIcon,
    roles: ["sales_professional"],
  },
  {
    title: "Inbox",
    url: "candidate-inbox",
    icon: Inbox,
    roles: ["sales_professional"],
  },
  {
    title: "Calendar",
    url: "candidate-calender",
    icon: Calendar,
    roles: ["sales_professional"],
  },
  {
    title: "Setting",
    url: "candidate-settings",
    icon: UserIcon,
    roles: ["sales_professional"],
  },
];

export function Sidebar() {
  const { pathname } = useLocation();
  //const { setOpenMobile } = useSidebar();
  const { isOpenMobile, setOpenMobile } = useSidebar();

  // Get user role from localStorage
  const role = useMemo(() => {
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    return user?.role || "";
  }, []);

  // Filter menu based on role
  const filteredItems = useMemo(() => {
    return allItems.filter((item) => item.roles.includes(role));
  }, [role]);

  useEffect(() => {
    setOpenMobile(false);
  }, [pathname]);

  return (
    <CnSidebar
      className={cn(
        "fixed z-50 inset-y-0 left-0 w-64 bg-white border-r transition-transform duration-300 lg:static lg:translate-x-0",
        {
          "-translate-x-full": !isOpenMobile,
          "translate-x-0": isOpenMobile,
        }
      )}
    >
      <SidebarHeader className="px-6 pt-10 pb-[60px]">
        <NavLink to="/">
          <img src={logo} alt="sharelink Logo" className="w-[153px]" />
        </NavLink>
      </SidebarHeader>

      <SidebarContent className="px-2">
        <SidebarGroup className="p-0">
          <SidebarGroupContent>
            <SidebarMenu className="gap-4">
              {filteredItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    className={cn(
                      "h-10 rounded-[20px] p-[18px] transition-colors duration-200 flex items-center gap-2 border-l-4",
                      {
                        "bg-gray-800 text-white border-l-yellow-400":
                          pathname.startsWith(`/${item.url}`),
                        "hover:bg-muted hover:text-foreground border-l-transparent":
                          !pathname.startsWith(`/${item.url}`),
                      }
                    )}
                  >
                    <Link to={item.url}>
                      <item.icon />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-2">
        <Card className="bg-[#002868]">
          <CardHeader>
            <CardTitle>
              <h1 className="text-white text-xl font-bold">
                Elevate Your Recruitment Strategy
              </h1>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-white">
              Upgrade your recruitment with new features for better efficiency
              and effectiveness.
            </p>
          </CardContent>
          <CardFooter>
            <Button
              variant="secondary"
              className="rounded-md p-[18px] w-full bg-[#FCE38A] border border-[#EFEFF4] text-primary justify-start"
            >
              Upgrade Now
            </Button>
          </CardFooter>
        </Card>
      </SidebarFooter>
    </CnSidebar>
  );
}
