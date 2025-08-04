import { MoveRight } from "lucide-react";
import Herologo1 from "@/assets/herologo1";
import Herologo2 from "@/assets/herologo2";
import Herologo3 from "@/assets/herologo3";
import faqbg from "../../../../assets/faqbg.png";
import { useGetHomeData } from "@/hooks/home.hook";

const Hero = () => {
  const { homedata } = useGetHomeData();
  const hero = homedata?.hero_section;

  return (
    <div
      className="w-full bg-cover bg-center relative md:py-20" // Added relative positioning
      style={{ backgroundImage: `url(${faqbg})` }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-10 min-h-[50vh]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left Section - Text */}
          <div
            className="lg:col-span-7 text-center lg:text-left order-2 lg:order-1" // Reverse order for mobile
            data-aos="fade-up"
          >
            <h1 className="text-primary text-2xl sm:text-3xl md:text-4xl lg:text-[42px] xl:text-[60px] 2xl:text-[72px] font-semibold leading-tight lg:leading-snug 2xl:leading-[85px] font-manrope">
              {hero?.title}
            </h1>
            <div
              dangerouslySetInnerHTML={{ __html: hero?.description }}
              className="text-[#546F9A] my-8 text-sm sm:text-base font-manrope leading-relaxed"
              data-aos="fade-up"
            ></div>

            {/* CTA Buttons */}
            <div
              className="flex flex-col sm:flex-row gap-4 sm:gap-10 justify-center lg:justify-start items-center"
              data-aos="fade-up"
            >
              <button className="rounded-full bg-[#00245F] hover:bg-primary duration-300 text-white py-3.5 px-7 text-sm sm:text-base flex items-center gap-2 hover:bg-primary-dark transition">
                <span className="font-medium">Schedule Call</span>
                <span className="ml-6">
                  <MoveRight size={22} />
                </span>
              </button>
              <p className="text-primary hover:text-primary-foreground text-md font-semibold cursor-pointer underline">
                View Case Study
              </p>
            </div>

            {/* Logos */}
            <div
              className="mt-8 flex flex-col sm:flex-row gap-4 sm:gap-8 justify-center lg:justify-start items-center"
              data-aos="fade-up"
            >
              <p className="text-[14px] font-semibold leading-[160%] capitalize font-manrope text-primary max-w-[10rem] text-center sm:text-left">
                Trusted by the world's biggest brands
              </p>
              <div className="flex flex-wrap justify-center items-center gap-8">
                <Herologo1 className="w-16 sm:w-20 md:w-24" />
                <Herologo2 className="w-16 sm:w-20 md:w-24" />
                <Herologo3 className="w-16 sm:w-20 md:w-24" />
              </div>
            </div>
          </div>

          {/* Right Section - Image */}
          <div
            className="lg:col-span-5 w-full flex justify-center order-1 lg:order-2" // Reverse order for mobile
            data-aos="zoom-in"
          >
            <img
              src={hero?.image}
              alt="Hero Image"
              className="w-full max-w-[400px] sm:max-w-[500px] md:max-w-[600px] lg:max-w-[700px] h-auto object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
