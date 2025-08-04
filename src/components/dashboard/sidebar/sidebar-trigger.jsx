import { useSidebar } from "@/components/ui/sidebar";
import { MenuIcon } from "lucide-react";

export default function SidebarTrigger() {
  const { toggleSidebar } = useSidebar();

  return (
    <button
      onClick={toggleSidebar}
      className="p-2 md:hidden text-gray-700 hover:text-black focus:outline-none"
      aria-label="Toggle Sidebar"
    >
      <MenuIcon className="w-6 h-6" />
    </button>
  );
}
