import { Badge } from "@/components/ui/badge";
import faqbg from "../../.././../assets/faqbg.png";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Calendar, DollarSign, Users } from "lucide-react";
import { useGetConsultingData } from "@/hooks/consulting.hook";

const Work = () => {
  const { consultingdata } = useGetConsultingData();
  console.log({ consultingdata });
  const lists = consultingdata?.ai_powered_insights;
  return (
    <div
      className="py-16 bg-cover bg-center"
      style={{ backgroundImage: `url(${faqbg})` }}
    >
      <div className="container">
        {/* Badge Section */}
        <div className="flex justify-center">
          <Badge className="flex items-center gap-2 rounded-full bg-white px-4 py-2 shadow-md">
            <div className="h-3 w-3 rounded-full bg-yellow-500"></div>
            How It Works:
          </Badge>
        </div>

        {/* Title Section */}
        <div className="text-center max-w-4xl mx-auto mt-6 px-4">
          <h1 className="text-primary text-3xl sm:text-4xl md:text-5xl font-semibold leading-tight">
            AI-powered insights to assess and boost sales performance.
          </h1>
        </div>

        {/* Cards Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-12 px-4">
          {lists?.map((card) => (
            <Card
              key={card.id}
              className="bg-[#EFEFEF] shadow-lg rounded-2xl transition-transform transform hover:scale-105"
            >
              <CardHeader className="flex flex-col items-center text-center">
                <div className="h-12 w-12 rounded-full bg-primary text-white flex justify-center items-center">
                  {card.icon}
                </div>
              </CardHeader>
              <CardContent className="text-center">
                <h2 className="text-primary text-xl font-semibold">
                  {card.title.replace(/<[^>]*>/g, "")}
                </h2>
              </CardContent>
              <CardFooter className="text-center text-gray-600 px-6 pb-6">
                <p>{card.description.replace(/<[^>]*>/g, "")}</p>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
