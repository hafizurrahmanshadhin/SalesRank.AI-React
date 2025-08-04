import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const colorMap = {
  "Mid-level": "bg-blue-100 text-blue-700",
  "5+ Years": "bg-green-100 text-green-700",
  "Full-time": "bg-purple-100 text-purple-700",
  Remote: "bg-orange-100 text-orange-700",
};

export default function ProfileCard({
  initials,
  department,
  name,
  title,
  badges,
  startDate,
  status,
}) {
  return (
    <Card className="shadow-md border border-gray-200 rounded-xl bg-white mb-5">
      <CardHeader>
        <CardTitle>
          <div className="flex gap-3 items-center">
            <div className="h-14 w-14 bg-yellow-100 rounded-full flex items-center justify-center">
              <span className="text-gray-600 text-lg font-semibold">
                {initials}
              </span>
            </div>
            <div>
              <Badge className="bg-gray-200 text-gray-700">{department}</Badge>
              <h1 className="text-lg font-semibold text-primary">{name}</h1>
              <p className="text-sm text-gray-500">{title}</p>
            </div>
          </div>
        </CardTitle>
      </CardHeader>

      <CardContent>
        <div className="flex flex-wrap gap-2">
          {badges.map((badge, idx) => (
            <Badge
              key={idx}
              className={colorMap[badge] || "bg-gray-100 text-gray-700"}
            >
              {badge}
            </Badge>
          ))}
        </div>
      </CardContent>

      <CardFooter className="border-t pt-4 flex justify-between text-sm text-gray-700">
        <div>
          <h4 className="text-gray-500">Start Date</h4>
          <h1 className="font-semibold text-primary hover:text-white">
            {startDate}
          </h1>
        </div>
        <div className="text-right">
          <h4 className="text-gray-500">Onboarding Status</h4>
          <Badge className="bg-gray-200 text-gray-700 hover:text-white">
            {status}
          </Badge>
        </div>
      </CardFooter>
    </Card>
  );
}
