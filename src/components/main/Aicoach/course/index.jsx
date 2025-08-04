import { Button } from "@/components/ui/button";
import faqbg from "../../../../assets/faqbg.png";
import img1 from "../../../../assets/aiimg7.png";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useGetAicoachData } from "@/hooks/aicoach.hook";

const Course = () => {
  const { aicoachdata } = useGetAicoachData();
  console.log({ aicoachdata });
  const course = aicoachdata?.courses;
  const lists = aicoachdata?.courses.list;
  console.log(lists);
  return (
    <div
      className="bg-cover bg-center py-12 px-5"
      style={{ backgroundImage: `url(${faqbg})` }}
    >
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center mb-10">
          <div className="max-w-2xl text-center md:text-left">
            <h1 className="text-primary text-4xl font-semibold leading-[150%]">
              {course?.title}
            </h1>
            <p className="text-lg font-normal leading-[150%] text-[#59595A] mt-2">
              {course?.description.replace(/<[^>]*>/g, "")}
            </p>
          </div>
          <div className="mt-4 md:mt-0">
            <Button className="text-white px-6 py-3">View More</Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {lists?.map((course) => (
            <Card
              key={course.id}
              className="bg-[#F0F0F0] shadow-md rounded-lg overflow-hidden"
            >
              <CardHeader>
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-full object-cover"
                />
              </CardHeader>
              <CardContent>
                <div className="flex flex-col md:flex-row justify-between items-center mb-4">
                  <div className="flex flex-col md:flex-row items-start md:items-center">
                    <Badge className="text-primary bg-white text-[16px] font-medium leading-normal px-3 py-1 mb-2 md:mb-0 truncate">
                      {course.course_duration}
                    </Badge>
                    <Badge className="text-primary bg-white text-[16px] font-medium leading-normal ml-0 md:ml-2 mb-2 md:mb-0 truncate">
                      {course.course_level}
                    </Badge>
                  </div>
                  <p className="text-primary text-sm md:text-[18px] font-medium mt-2 md:mt-0">
                    {course.instructor}
                  </p>
                </div>

                <h2 className="text-primary text-xl font-semibold leading-[150%] mb-2">
                  {course.course_title}
                </h2>
                <p className="text-gray-600 text-sm">
                  {course.description.replace(/<[^>]*>/g, "")}
                </p>
              </CardContent>
              <CardFooter className="p-6">
                <Button className="w-full text-white font-medium py-3">
                  Get it Now
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Course;
