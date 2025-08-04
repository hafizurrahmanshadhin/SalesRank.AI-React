import { Badge } from "@/components/ui/badge";

import img1 from "../../../../assets/consulting1.png";
import img2 from "../../../../assets/consulting2.png";
import img3 from "../../../../assets/consulting3.png";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import Dollar from "@/assets/dollar";
import { useGetConsultingData } from "@/hooks/consulting.hook";

const Growth = () => {
  const { consultingdata } = useGetConsultingData();
  console.log({ consultingdata });
  const lists = consultingdata?.growth_story?.list;

  return (
    <div className="py-6 md:py-10 bg-cover bg-center bg-gradient-to-r from-[#103570] to-blue-600">
      <div className="container px-4 sm:px-6">
        <div className="mb-8 md:mb-12">
          <Badge className="rounded-full bg-white py-1 md:py-2 px-3 md:px-5 mb-4">
            <div className="h-2 md:h-3 w-2 md:w-3 rounded-full bg-yellow-500 mr-1 md:mr-2"></div>
            Why It Matters
          </Badge>
          <h1 className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-[64px] font-normal leading-tight md:leading-[120%] max-w-full lg:max-w-4xl">
            Your Growth Story Starts Here. Speak with Our Experts Today.
          </h1>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10 py-6 md:py-10">
          {lists?.map((card, index) => (
            <Card
              key={index}
              className="flex flex-col h-full transition-all hover:shadow-lg p-4 relative overflow-visible"
            >
              {/* Unique icon for each card */}
              <div className="absolute top-4 left-8 md:left-14 z-10 bg-white p-2 rounded-full shadow-md">
                {card.icon}
              </div>

              <CardHeader className="flex items-center justify-center p-0">
                <img
                  src={card.image}
                  alt={card.title}
                  className="w-full h-auto max-h-[200px] md:max-h-[300px] object-contain"
                />
              </CardHeader>
              <CardContent className="flex-grow p-4 md:p-6">
                <p className="text-primary text-xl sm:text-2xl md:text-3xl lg:text-[36px] font-medium leading-snug md:leading-[120%]">
                  {card.title}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Growth;
