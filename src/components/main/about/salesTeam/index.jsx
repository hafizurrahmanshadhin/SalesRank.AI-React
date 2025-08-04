import faqbg from "../../.././../assets/faqbg.png";
import img from "../../../../assets/salesteamimg.png";
import img1 from "../../../../assets/salesteam.png";
import cardlogo from "../../../../assets/cardsaleslogo.png";
import salesIcon from "../../../../assets/sales-icon.png";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { MoveRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useGetAbout } from "@/hooks/about.hook";

const Salesteam = () => {
  const { about } = useGetAbout();
  console.log({ about });
  const data = about?.ai_prompt;
  const features = about?.features;

  console.log(features);

  return (
    <>
      <div style={{ backgroundImage: `url(${faqbg})` }}>
        <div className="container sm:py-10">
          <div className="flex flex-col md:flex-row gap-10">
            <div>
              <h1 className="text-primary max-w-3xl text-2xl md:text-[32px] xl:text-[36px] 2xl:text-[64px] font-semibold leading-tight font-manrope">
                {data?.title}
              </h1>
            </div>
            <div>
              <img src={data?.image} alt="" />
            </div>
          </div>

          <div>
            {features?.map((item, index) => {
              const isEven = index % 2 === 0;

              return (
                <div
                  key={index}
                  className="flex flex-col lg:flex-row justify-between gap-5 md:gap-10 items-center py-10"
                >
                  {isEven ? (
                    // Even layout
                    <>
                      <div className="flex flex-col md:flex-row gap-5 md:gap-10">
                        <div className="flex-shrink-0">
                          <img
                            src={item.image}
                            alt=""
                            className="w-full h-[300px] object-cover sm:h-auto rounded-lg shadow-lg"
                          />
                        </div>
                        <div className="flex-1">
                          <Card className="max-w-sm h-full relative bg-transparent border-none">
                            <CardHeader>
                              <CardTitle>
                                <div>
                                  <img
                                    src={salesIcon}
                                    alt=""
                                    className="w-12 h-12"
                                  />
                                </div>
                              </CardTitle>
                              <CardTitle>
                                <h1 className="text-xl xl:text-[26px] font-normal font-manrope max-w-[375px] leading-normal py-4 text-[#1F2130]">
                                  {item?.title}
                                </h1>
                              </CardTitle>
                              <CardDescription>
                                <p className="text-base max-w-xs sm:mb-8 text-[#666573] font-manrope">
                                  <span
                                    dangerouslySetInnerHTML={{
                                      __html: item?.description,
                                    }}
                                  ></span>
                                </p>
                              </CardDescription>
                            </CardHeader>
                            <CardFooter>
                              <Button className="bg-[#1e3471] hover:bg-primary text-white p-5 rounded-full w-full sm:w-auto flex gap-10 justify-between hover:bg-primary-dark h-[55px] text-lg sm:text-xl font-manrope pl-8 pr-3">
                                Explore Now
                                <span className="h-9 w-9 bg-[#f3d596] text-primary p-2 flex justify-center items-center rounded-full">
                                  <MoveRight size={22} />
                                </span>
                              </Button>
                            </CardFooter>
                          </Card>
                        </div>
                      </div>
                      <div className="flex-shrink-0 hidden lg:block">
                        <h1 className="text-[#dcdcde] text-right text-[96px] font-normal leading-normal">
                          {String(index + 1).padStart(2, "0")}.
                        </h1>
                      </div>
                    </>
                  ) : (
                    // Odd layout
                    <>
                      <div className="flex-shrink-0 hidden lg:block">
                        <h1 className="text-[#dcdcde] text-right text-[96px] font-normal leading-normal">
                          {String(index + 1).padStart(2, "0")}.
                        </h1>
                      </div>
                      <div className="flex flex-col md:flex-row gap-10">
                        <div className="flex-shrink-0">
                          <img
                            src={item.image}
                            alt=""
                            className="w-full h-[300px] object-cover sm:h-auto rounded-lg shadow-lg"
                          />
                        </div>
                        <div className="flex-1">
                          <Card className="max-w-sm h-full relative bg-transparent border-none">
                            <CardHeader>
                              <CardTitle>
                                <div>
                                  <img
                                    src={salesIcon}
                                    alt=""
                                    className="w-12 h-12"
                                  />
                                </div>
                              </CardTitle>
                              <CardTitle>
                                <h1 className="text-xl xl:text-[26px] font-normal font-manrope max-w-[375px] leading-normal py-4 text-[#1F2130]">
                                  {item?.title}
                                </h1>
                              </CardTitle>
                              <CardDescription>
                                <p className="text-base max-w-xs sm:mb-8 text-[#666573] font-manrope">
                                  <span
                                    dangerouslySetInnerHTML={{
                                      __html: item?.description,
                                    }}
                                  ></span>
                                </p>
                              </CardDescription>
                            </CardHeader>
                            <CardFooter>
                              <Button className="bg-[#1e3471] hover:bg-primary text-white p-5 rounded-full w-full sm:w-auto flex gap-10 justify-between hover:bg-primary-dark h-[55px] text-lg sm:text-xl font-manrope pl-8 pr-3">
                                Explore Now
                                <span className="h-9 w-9 bg-[#f3d596] text-primary p-2 flex justify-center items-center rounded-full">
                                  <MoveRight size={22} />
                                </span>
                              </Button>
                            </CardFooter>
                          </Card>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
};

export default Salesteam;
