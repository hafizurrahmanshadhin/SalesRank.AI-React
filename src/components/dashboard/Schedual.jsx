import { Calendar } from "lucide-react";

const scheduleData = [
  {
    time: "1:00 PM",
    title: "Marketing Strategy Presentation",
    department: "Marketing",
    color: "bg-yellow-300",
    dot: "bg-yellow-400",
  },
  {
    time: "2:30 PM",
    title: "HR Policy Update Session",
    department: "Human Resources",
    color: "bg-yellow-100",
    dot: "bg-yellow-200",
  },
  {
    time: "4:00 PM",
    title: "Customer Feedback Analysis",
    department: "Customer Support",
    color: "bg-blue-100",
    dot: "bg-blue-300",
  },
  {
    time: "5:30 PM",
    title: "Financial Reporting Session",
    department: "Finance",
    color: "bg-gray-100",
    dot: "bg-gray-300",
  },
];

export default function Schedule() {
  return (
    <div className="w-full max-w-full mx-auto rounded-xl p-5 ">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-semibold text-gray-800">Schedule</h2>
        <button className="flex items-center gap-1 text-sm text-gray-600 border px-3 py-1.5 rounded-md">
          <Calendar size={16} />
          Today
        </button>
      </div>
      {/*  border-l-2 border-dashed border-gray-300 */}
      {/* Timeline */}
      <div className="relative">
        {/* Vertical Dotted Line */}
        <div className="absolute left-5 top-0 bottom-0 w-0.5  z-0" />

        <div className="space-y-8">
          {scheduleData.map((event, index) => (
            <div
              key={index}
              className="flex items-start pl-12 pr-2 sm:pl-14 relative"
            >
              {/* Time */}
              <div className="absolute left-0 top-0 w-12 text-right text-sm text-gray-500 pr-1">
                {event.time}
              </div>

              {/* Dot */}
              <div
                className={`w-3 h-3 rounded-full mt-1.5 z-10 ${event.dot}`}
              />

              {/* Event Card */}
              <div
                className={`ml-3 rounded-lg px-4 py-2 ${event.color} w-full`}
              >
                <p className="font-medium text-sm text-gray-900">
                  {event.title}
                </p>
                <p className="text-xs text-gray-600">{event.department}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
