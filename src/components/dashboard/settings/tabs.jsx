import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Mydetails from "./mydetails";
import Password from "./password";
import Team from "./team";
import Notification from "./notification";

const Tab = () => {
  return (
    <div className="w-full  ">
      <Tabs defaultValue="mydetails" className="w-full bg-transparent">
        <TabsList className="flex border-b w-full">
          {[
            { value: "mydetails", label: "My Details" },
            // { value: "profile", label: "Profile" },
            { value: "password", label: "Password" },
            { value: "team", label: "Team" },
            { value: "notification", label: "Notification" },
          ].map((tab) => (
            <TabsTrigger
              key={tab.value}
              value={tab.value}
              className="relative inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-muted-foreground
          data-[state=active]:text-blue-600
          data-[state=active]:font-semibold
          after:content-['']
          after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:h-[2px] after:w-full
          after:bg-blue-600 after:transition-all
          data-[state=inactive]:after:bg-transparent"
            >
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>
        <TabsContent value="mydetails">
          <Mydetails />
        </TabsContent>
        <TabsContent value="profile">Manage your profile here.</TabsContent>
        <TabsContent value="password">
          <Password />
        </TabsContent>
        <TabsContent value="team">
          <Team />
        </TabsContent>
        <TabsContent value="notification">
          <Notification />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Tab;
