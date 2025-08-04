import { Button } from "@/components/ui/button";
import faqbg from "../../.././../assets/faqbg.png";
import aboutherobg from "../../../../assets/aboutherobg.png";
import { useGetAbout } from "@/hooks/about.hook";
const Hero = () => {
  const { about } = useGetAbout();
  console.log({ about });
  const data = about?.hero_section;
  const missionstatement = about?.mission_statement;
  return (
    <>
      <div style={{ backgroundImage: `url(${faqbg})` }} className="lg:py-20">
        <div className="container py-10">
          <div className="flex flex-col lg:flex-row gap-10 lg:gap-20">
            <div className="max-w-[840px]">
              <h1
                style={{ lineHeight: "1.3" }}
                className="text-primary text-3xl md:text-4xl xl:text-5xl 2xl:text-[58px] font-semibold leading-loose tracking-[-1.44px] font-manrope"
              >
                {data?.title}
              </h1>
            </div>

            {/* Right Section */}
            <div className="max-w-[540px] ">
              <p className="text-[#335386] text-sm sm:text-base md:text-lg font-medium leading-[180%] font-manrope">
                <span
                  dangerouslySetInnerHTML={{ __html: data?.description }}
                ></span>
              </p>

              <Button className="text-white rounded-full px-6 font-manrope mt-4 h-[50px]">
                Join With Us
              </Button>
            </div>
          </div>

          <div className="py-10">
            <img src={missionstatement?.image} alt="" />
          </div>

          <div>
            <h1 className="text-primary py-3 text-sm sm:text-lg lg:text-xl 2xl:text-[30px] font-normal font-manrope leading-[160%]">
              <span
                dangerouslySetInnerHTML={{
                  __html: missionstatement?.description,
                }}
              ></span>
            </h1>
          </div>
        </div>
      </div>
    </>
  );
};

export default Hero;
