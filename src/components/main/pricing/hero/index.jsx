import faqbg from "../../.././../assets/pricebg.png";
import img from "../../../../assets/priceimg.png";
import img1 from "../../../../assets/priceimg1.png";
import { useGetPrice } from "@/hooks/pricing.hook";

const Hero = () => {
  const { pricedata } = useGetPrice();
  console.log({ pricedata });
  const hero = pricedata?.hero_section;
  console.log(hero);

  return (
    <>
      <div style={{ backgroundImage: `url(${faqbg})` }}>
        <div className="container py-10">
          <div className="flex flex-col md:flex-row justify-between items-center md:items-end gap-6 md:gap-10">
            <div className="text-center md:text-left">
              <h1 className="text-primary max-w-2xl text-4xl sm:text-5xl md:text-7xl lg:text-[80px] font-normal leading-none tracking-[-0.8px]">
                {hero?.title}
              </h1>
            </div>
            <div className="flex-shrink-0">
              <img
                src={img}
                alt=""
                className="w-full md:w-auto max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg"
              />
            </div>
          </div>

          <div className="py-10 flex flex-col md:flex-row gap-10 items-center">
            <div>
              <img src={hero?.image} alt="" />
            </div>
            <div>
              <h1 className="text-primary max-w-lg pb-3 text-[36px] font-normal leading-[130%] tracking-[-0.36px]">
                {hero?.sub_title}
              </h1>
              <p className="text-[19.015px] max-w-xl font-light leading-[120%] tracking-[-0.38px]">
                {hero?.description.replace(/<[^>]*>/g, "")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Hero;
