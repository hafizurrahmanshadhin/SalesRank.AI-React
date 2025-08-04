import { Button } from "@/components/ui/button";
import faqbg from "../../../../assets/rankbg.png";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { MoveRight } from "lucide-react";
import { useGetHomeData } from "@/hooks/home.hook";

const Rank = () => {
  const { homedata } = useGetHomeData();

  const blogdata = homedata?.blogs_preview_section || [];
  const cardData = blogdata?.blogs;

  return (
    <div
      className="bg-cover bg-center py-10 md:py-20"
      style={{ backgroundImage: `url(${faqbg})` }}
      data-aos="fade-up"
    >
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:gap-32 items-center">
          <div data-aos="fade-right">
            <h1 className="text-primary text-xl max-w-[750px] sm:text-4xl md:text-3xl 2xl:text-5xl font-semibold font-manrope">
              {blogdata?.title}
            </h1>
          </div>

          <div className="mt-6 lg:mt-0" data-aos="fade-left">
            <p className="text-primary-foreground text-sm sm:text-base md:text-lg max-w-[560px] font-normal">
              <span
                dangerouslySetInnerHTML={{ __html: blogdata?.description }}
              ></span>
            </p>
            <Button
              variant="outline"
              className="rounded-full px-10 py-5 text-primary mt-6 lg:mt-4 text-md bg-transparent border-primary hover:bg-primary hover:text-white"
              data-aos="zoom-in"
            >
              See more
            </Button>
          </div>
        </div>

        {/* Cards Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
          {cardData?.map((card) => (
            <Card
              key={card.id}
              className="max-w-md border-none"
              data-aos="fade-up"
            >
              <CardHeader>
                <CardTitle>
                  <h1 className="text-primary text-xl xl:text-[26px] font-semibold xl:leading-[150%] tracking-[-0.78px] max-w-md">
                    {card.title}
                  </h1>
                </CardTitle>
              </CardHeader>

              <CardFooter className="flex justify-between items-center">
                <p className="text-primary-foreground max-w-[15rem] overflow-hidden text-[14px] font-manrope font-medium leading-[160%]">
                  {card.description}
                </p>
                <Button className="bg-transparent hover:bg-primary px-5 h-[40px] text-primary border hover:text-white rounded-full border-primary">
                  <MoveRight />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Rank;
