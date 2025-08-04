import faqbg from "../../.././../assets/faqbg.png";
import aicoachbg from "../../../../assets/aicoachbg.png";
import img from "../../../../assets/aihero.png";
import img1 from "../../../../assets/aiavatar1.png";
import img2 from "../../../../assets/aiavatar2.png";
import img3 from "../../../../assets/aiavatar3.png";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useGetAicoachData } from "@/hooks/aicoach.hook";

const Hero = () => {
  const { aicoachdata } = useGetAicoachData();
  console.log({ aicoachdata });
  const hero = aicoachdata?.hero_section;
  return (
    <div
      className="relative bg-cover bg-center py-5"
      style={{ backgroundImage: `url(${faqbg})` }}
    >
      <div
        className="bg-cover"
        style={{ backgroundImage: `url(${aicoachbg})` }}
      >
        <div className="container mx-auto px-6 flex flex-col lg:flex-row justify-between items-center gap-20 py-5">
          <div className="max-w-2xl">
            <h1 className="text-primary max-w-md text-4xl md:text-[80px] font-medium leading-tight tracking-[-0.8px]">
              {hero?.title}
            </h1>

            <div className="flex flex-col md:flex-row items-center gap-5 py-10">
              <img
                src={hero?.image}
                alt="AI Avatar"
                className="p-2 rounded-lg"
              />
              <p className="text-primary-foreground text-[20px] font-medium leading-[163%] max-w-xs">
                {hero?.description.replace(/<[^>]*>/g, "")}
              </p>
            </div>

            <div className="flex flex-col gap-10 mt-10">
              {[
                { img: img2, number: "2000+", text: "Your protection" },
                { img: img3, number: "7001+", text: "Your protection" },
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-4">
                  <div className="bg-white p-3 rounded-xl drop-shadow-xl">
                    <img src={item.img} alt="" className="w-14 h-14 " />
                  </div>
                  <div>
                    <h1 className="text-primary text-[40px] font-semibold leading-[110%] tracking-[-0.4px]">
                      {item.number}
                    </h1>
                    <p className="text-primary-foreground text-[20px] font-medium leading-[163%]">
                      {item.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative ">
            <img src={hero?.banner} alt="AI Hero" className=" drop-shadow-xl" />

            {/* Floating Card */}
            <div className="absolute bottom-[-55px] left-4 transform -translate-x-1/2 w-full max-w-sm hidden lg:block">
              <Card className="bg-white rounded-2xl shadow-xl p-6">
                <CardHeader>
                  <div className="flex justify-between">
                    <CardTitle className="text-primary text-[40px] font-semibold leading-[110%] tracking-[-0.4px]">
                      721+
                    </CardTitle>
                    <CardTitle className="text-primary text-[40px] font-semibold leading-[110%] tracking-[-0.4px]">
                      1000+
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-primary text-[28px] font-semibold leading-normal">
                    {hero?.sub_title.replace(/<[^>]*>/g, "")}
                  </p>
                </CardContent>
                <CardFooter>
                  <p className="text-primary-foreground text-[17px] font-medium leading-[163%]">
                    {hero?.sub_description.replace(/<[^>]*>/g, "")}
                  </p>
                </CardFooter>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
