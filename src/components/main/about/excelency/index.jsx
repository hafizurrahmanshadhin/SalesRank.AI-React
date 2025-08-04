import faqbg from "../../.././../assets/faqbg.png";
import img from "../../../../assets/excelency.png";
import { MoveRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useGetAbout } from "@/hooks/about.hook";
const Excellency = () => {
  const { about } = useGetAbout();
  console.log({ about });
  const data = about?.partner_spotlight;

  console.log(data);

  return (
    <>
      <div style={{ backgroundImage: `url(${faqbg})` }}>
        <div className="container py-10 md:py-20">
          <div className="flex flex-col lg:flex-row gap-10">
            <div>
              <img src={data?.image} alt="" className="w-full h-[360px] object-cover lg:h-auto lg:max-w-[520px]" />
            </div>
            <div>
              <h1 className="text-primary max-w-3xl md:text-[36px] 2xl:text-[54px] font-semibold leading-tight font-manrope">
                {data?.title}
              </h1>
              <p className="text-[#61626e] text-[16px] sm:text-[18px] 2xl:text-[20px] font-semibold font-manrope max-w-[830px] xl:leading-[35px] mt-6">
                {data?.description.replace(/<[^>]*>/g, "")}
              </p>

              <div className="max-w-xl mx-auto mt-20">
                <div className="flex  flex-col lg:flex-row justify-between gap-10">
                  <div className="w-full lg:w-[200px] h-[200px] bg-[#C4C4C4]  rounded"></div>
                  <div className="flex-1">
                    <h1 className="text-primary text-[20px] 2xl:text-[26px] font-normal leading-normal">
                      Comprehensive Solutions Tailored to Your Sales Team’s
                      Needs
                    </h1>
                    <Button className="bg-[#1F2130] text-[18px] text-white p-5 font-manrope font-normal rounded-full mt-5 flex gap-10 justify-between w-full sm:w-auto h-[50px] pl-8 pr-3">
                      Join Now
                      <span className="h-7 w-7 bg-white text-primary p-2 flex justify-center items-center rounded-full">
                        <MoveRight />
                      </span>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Excellency;
