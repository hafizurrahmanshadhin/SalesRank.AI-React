import BarChartComponent from "@/components/dashboard/BarChartComponent";
import { Badge } from "@/components/ui/badge";
import { Ellipsis } from "lucide-react";

import { DatePicker } from "@/components/dashboard/candidate/navbar/date-picker";
import PieChartComponent from "@/components/dashboard/PieChartComponent";
import Experience from "@/components/dashboard/Experience";
import Personalinfo from "@/components/dashboard/Personalinfo";
import Schedual from "@/components/dashboard/Schedual";
import RankChart from "@/components/dashboard/RankChart";

const Dashboard = () => {
  return (
    <div className="space-y-4 h-screen">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        {/* Left Section: Summary Cards and Charts */}
        <div className="lg:col-span-3 space-y-4">
          {/* Summary Cards: 3 Cards in 1 Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <TopSection />
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="bg-white rounded-lg p-5">
              <ChartBar />
            </div>
            <div className="bg-white rounded-lg p-5">
              <ChartPie />
            </div>
          </div>
        </div>

        {/* Right Section: Rank Chart spans 2 rows */}
        <div className="bg-[#E9F0FF] rounded-lg p-5 lg:row-span-2 h-full">
          <ChartRank />
        </div>
      </div>

      {/* Lower Section: Experience, Info, Schedule */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Experience */}
        <div className="lg:col-span-6 2xl:col-span-5">
          <div className="bg-white rounded-lg p-5 h-full">
            <Experience />
          </div>
        </div>

        {/* Personal Info */}
        <div className="lg:col-span-6 2xl:col-span-4">
          <div className="bg-white rounded-lg p-5 h-full">
            <Personalinfo />
          </div>
        </div>

        {/* Schedule */}
        <div className="lg:col-span-12 2xl:col-span-3">
          <div className="bg-white rounded-lg p-5 h-full">
            <Schedual />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

function TopSection() {
  const stats = [
    {
      title: "Shortlisted",
      value: "869",
      change: "+19.8%",
      bg: "#FEF6C9",
    },
    {
      title: "Hired",
      value: "236",
      change: "+6.87%",
      bg: "#E9FFEA",
    },
    {
      title: "Rejected",
      value: "429",
      change: "-28%",
      bg: "#FFECEC",
    },
  ];
  return (
    <>
      {stats.map((item, index) => (
        <div
          key={index}
          className="rounded-lg p-5 hover:bg-[#FDE9A1]"
          style={{ backgroundColor: item.bg }}
        >
          <div className="flex justify-between">
            <h1 className="text-[#6D6E75] text-[12px] font-normal">
              {item.title}
            </h1>
            {/* <Ellipsis size={15} /> */}
          </div>
          <div className="flex justify-between pt-3">
            <h1 className="text-xl font-semibold">{item.value}</h1>
            <Badge className="bg-white text-primary hover:text-white text-xs">
              {item.change}
            </Badge>
          </div>
        </div>
      ))}
    </>
  );
}

function ChartRank() {
  return (
    <>
      <div>
        <div className="flex justify-between">
          <h1 className="text-[#0C0D19] text-[16px] font-medium">Your Rank</h1>
          <div>
            <Ellipsis size={15} />
          </div>
        </div>
        <RankChart />
      </div>
    </>
  );
}

function ChartBar() {
  return (
    <>
      <div className="rounded-lg bg-white p-2">
        <div className="py-6 flex justify-between items-center">
          <h1 className="text-[#0C0D19] text-wrap flex flex-row font-medium text-[16px] leading-[125%]">
            Applications Status
          </h1>
          {/* <div>
            <DatePicker />
          </div> */}
        </div>
        <BarChartComponent />
      </div>
    </>
  );
}

function ChartPie() {
  return (
    <>
      <div className="rounded-lg bg-white p-2">
        <div className="py-2 flex justify-between items-center">
          <h1 className="text-[#0C0D19] font-medium text-[16px] leading-[125%] pb-10">
            Skills
          </h1>
        </div>
        <PieChartComponent />
      </div>
    </>
  );
}
