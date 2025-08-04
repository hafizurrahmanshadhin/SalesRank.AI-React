import OnboadingFooter from "@/components/dashboard/onboarding/onboading-footer";
import OnboardingCalender from "@/components/dashboard/onboarding/onboarding-calender";
import { Ellipsis } from "lucide-react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import DocumentSubmission from "@/components/dashboard/onboarding/documentsubmission";
import ProgressTracker from "@/components/dashboard/onboarding/ProgressTracker";
import ProfileCard from "@/components/dashboard/onboarding/profilecrad";

const Onboarding = () => {
  const profiles = [
    {
      initials: "OS",
      department: "Human Resources",
      name: "Olivia Smith",
      title: "HR Manager",
      badges: ["Mid-level", "5+ Years", "Full-time", "Remote"],
      startDate: "October 20, 2030",
      status: "In Progress",
    },
    {
      initials: "LS",
      department: "Marketing",
      name: "Laura Smith",
      title: "SEO Specialist",
      badges: ["Entry-level", "1 Year", "Full-time"],
      startDate: "October 22, 2030",
      status: "Pending",
    },
  ];
  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Left Section */}
        <div className="md:col-span-4">
          <OnboardingCalender />
        </div>

        {/* Right Section */}
        <div className="md:col-span-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Profile Card */}
            <div>
              <div className="flex justify-between items-center border-b pb-4 mb-4">
                <h1 className="text-xl font-semibold text-gray-800">
                  New Hires Profile
                </h1>
                <Ellipsis className="cursor-pointer text-gray-500" />
              </div>

              {profiles.map((profile, index) => (
                <ProfileCard key={index} {...profile} />
              ))}
            </div>
            <div className="bg-white shadow-lg rounded-lg p-6">
              <ProgressTracker />
            </div>
          </div>
          {/* Table Section */}
          <div className="bg-white shadow-lg rounded-lg p-6 overflow-x-auto mt-6">
            <DocumentSubmission />
          </div>
        </div>
      </div>
      {/* <div className="mt-6">
        <OnboadingFooter />
      </div> */}
    </div>
  );
};

export default Onboarding;
