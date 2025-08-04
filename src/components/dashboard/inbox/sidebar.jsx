import { useState } from "react";
import { Link, useLocation } from "react-router";
import { Inbox, Home, Calendar, User, LogOut, Plus } from "lucide-react";
import Tag1 from "@/assets/tag1";
import Tag2 from "@/assets/Tag2";

const Sidebarinbox = () => {
  const { pathname } = useLocation();
  const [isOpen, setIsOpen] = useState(true);

  const menuItems = [
    { name: "Inbox", icon: <Home />, url: "/dashboard/inbox" },
    // { name: "Starred", icon: <Inbox />, url: "/inbox" },
    { name: "Sent", icon: <Calendar />, url: "/dashboard/inbox/sent" },
    { name: "Drafts", icon: <User />, url: "/dashboard/inbox/draft" },
    { name: "Spam", icon: <User />, url: "/dashboard/inbox/spam" },
    { name: "Trash", icon: <User />, url: "/dashboard/inbox/trash" },
  ];

  return (
    <div
      className={`h-[calc(100svh-100px)] bg-white shadow-lg  rounded-md ${
        isOpen ? "w-44" : "w-20"
      } transition-all duration-300`}
    >
      {/* Sidebar Header */}
      <div className="flex items-center justify-between px-4">
        <h1 className={`text-xl font-semibold ${!isOpen && "hidden"}`}></h1>
        <button onClick={() => setIsOpen(!isOpen)} className="p-2">
          ☰
        </button>
      </div>

      {/* Sidebar Menu */}
      <nav className=" border-b py-2">
        {menuItems.map((item) => (
          <Link
            key={item.name}
            to={item.url}
            className={`flex items-center gap-3 p-3 rounded-lg mx-2 mt-2 text-gray-700 hover:bg-gray-200 ${
              pathname === item.url ? "bg-[#002868] text-white" : ""
            }`}
          >
            <span className="text-lg">{item.icon}</span>
            <span className={`${!isOpen && "hidden"}`}>{item.name}</span>
          </Link>
        ))}
      </nav>

      <div className="flex justify-between font-thin p-3">
        <p>Label</p>
        <div className="text-sm">
          <Plus />
        </div>
      </div>

      <div className="flex flex-col p-5 gap-3">
        <div className="flex gap-2">
          <Tag1 />
          Team
        </div>
        <div className="flex gap-2">
          <Tag2 />
          Candidates
        </div>
      </div>

      {/* Logout Button */}
      <div className="absolute bottom-4 left-4">
        <button className="flex items-center gap-2 p-3 text-gray-700 hover:bg-gray-200 rounded-lg">
          <LogOut className="text-lg" />
          <span className={`${!isOpen && "hidden"}`}>Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebarinbox;
