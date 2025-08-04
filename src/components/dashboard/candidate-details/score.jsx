import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

const Score = () => {
  return (
    <div className="space-y-6">
      {/* Score Summary */}
      <div className="rounded-lg bg-white p-4 shadow-sm">
        <h1 className="text-primary text-lg font-semibold mb-4">Score</h1>

        <div className="rounded-lg bg-[#F3F3F3] p-4 mb-4">
          <p className="text-xs text-gray-500">Overall Score</p>
          <p className="text-gray-700 text-base font-medium">
            <span className="text-2xl font-semibold text-black">50%</span>{" "}
            Matched
          </p>
        </div>

        {/* Score Details */}
        {[
          { label: "Application Completeness", value: 100, note: "10/10" },
          { label: "Skills Match", value: 50, note: "5/10" },
          { label: "Cultural Fit", value: 30, note: "3/10" },
        ].map((item, idx) => (
          <div key={idx} className="py-2">
            <div className="flex justify-between text-sm font-medium text-gray-700 mb-1">
              <span>{item.label}</span>
              <span>{item.note}</span>
            </div>
            <Progress value={item.value} />
          </div>
        ))}
      </div>

      {/* Upcoming Schedule */}
      <div className="rounded-lg bg-white p-4 shadow-sm">
        <h1 className="text-primary text-lg font-semibold mb-4">
          Upcoming Schedule
        </h1>
        <div className="bg-[#F3F3F3] rounded-lg p-4 space-y-3">
          <h2 className="text-primary text-base font-semibold">
            Technical Interview
          </h2>

          <div className="text-sm text-gray-700">
            <p className="font-medium">Date & Time</p>
            <p className="mb-2">October 15, 2030</p>

            <p className="font-medium">Platform</p>
            <p className="mb-2">Zoom</p>

            <p className="font-medium">Participants</p>
            <div className="space-y-1 mt-1">
              {["HR", "Technical Manager"].map((role, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <div className="h-5 w-5 rounded-full bg-yellow-500"></div>
                  <p>{role}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Job Applied */}
      <div className="rounded-lg bg-white p-4 shadow-sm">
        <h1 className="text-primary text-lg font-semibold mb-4">Job Applied</h1>

        <div className="flex gap-4 items-start mb-3">
          <div className="h-12 w-12 rounded-full bg-[#FCE38A] flex justify-center items-center text-sm font-bold text-gray-800">
            NE
          </div>
          <div>
            <h2 className="text-base font-semibold">Network Engineer</h2>
            <p className="text-sm text-gray-500">IT</p>
          </div>
        </div>

        <div className="flex gap-2 flex-wrap mb-3">
          <Badge className="bg-blue-100 text-blue-800 hover:text-white">
            Full-time
          </Badge>
          <Badge className="bg-green-100 text-green-800 hover:text-white">
            On-site
          </Badge>
        </div>

        <div className="border-b pb-3 space-y-1 text-sm text-gray-600">
          <div>Mid-level</div>
          <div>5 Years Experience</div>
        </div>

        <div className="flex justify-between items-center pt-3">
          <p className="text-sm font-medium text-gray-700">$80,000 - $95,000</p>
          <Button size="sm" className="text-white">
            See Details
          </Button>
        </div>
      </div>

      {/* Attachments */}
      <div className="rounded-lg bg-white p-4 shadow-sm">
        <h1 className="text-primary text-lg font-semibold mb-4">Attachments</h1>
        <div className="flex flex-wrap gap-4">
          {["Resume", "Portfolio"].map((item, idx) => (
            <div
              key={idx}
              className="p-3 bg-[#F2F3FF] rounded-lg min-w-[120px] text-center shadow-sm"
            >
              <h2 className="text-sm font-semibold text-gray-800">{item}</h2>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Score;
