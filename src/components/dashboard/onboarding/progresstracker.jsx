import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const progressData = [
  {
    name: "Olivia Smith",
    role: "Marketing Strategist",
    progressText: "Orientation Completed",
    progress: 80,
  },
  {
    name: "Laura Smith",
    role: "SEO Specialist",
    progressText: "Training Sessions in Progress",
    progress: 75,
  },
  {
    name: "Michael Johnson",
    role: "Copywriter",
    progressText: "Document Submission Completed",
    progress: 60,
  },
  {
    name: "Derek Hughes",
    role: "Social Media Manager",
    progressText: "Orientation in Progress",
    progress: 40,
  },
];

export default function ProgressTracker() {
  return (
    <div className="">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold text-gray-800">
          Progress Tracker
        </h2>
        <Select defaultValue="Marketing">
          <SelectTrigger className="w-[150px] h-9 text-sm">
            <SelectValue placeholder="Select Department" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Marketing">Marketing</SelectItem>
            <SelectItem value="Sales">Sales</SelectItem>
            <SelectItem value="HR">HR</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Progress List */}
      <div className="space-y-6">
        {progressData.map((user, i) => (
          <div key={i}>
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-yellow-400 rounded-full" />
              <span className="font-semibold text-sm text-gray-900">
                {user.name}
              </span>
              <span className="text-sm text-gray-500">– {user.role}</span>
            </div>
            <div className="text-sm text-gray-600 mt-1">
              <span className="font-medium">Progress:</span> {user.progressText}
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-gray-200 rounded-full h-2 mt-2 overflow-hidden">
              <div
                className="h-full bg-yellow-400 rounded-full transition-all"
                style={{ width: `${user.progress}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
