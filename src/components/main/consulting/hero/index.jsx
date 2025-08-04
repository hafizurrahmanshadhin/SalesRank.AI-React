import faqbg from "../../.././../assets/faqbg.png";
import bg from "../../../../assets/consultingbg1.png";
import img1 from "../../../../assets/conselting1.png";
import img2 from "../../../../assets/consultingbg.png";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useGetConsultingData } from "@/hooks/consulting.hook";

const Hero = () => {
  const { consultingdata } = useGetConsultingData();
  console.log({ consultingdata });
  const hero = consultingdata?.hero_section;
  return (
    <div
      className="bg-cover bg-center overflow-hidden"
      style={{ backgroundImage: `url(${faqbg})` }}
    >
      <div
        className="bg-cover bg-center min-h-[500px] md:min-h-[700px]"
        style={{ backgroundImage: `url(${bg})` }}
      >
        <div className="container py-5 md:py-10 flex flex-col md:flex-row items-center gap-4 md:gap-8">
          {/* Left Content - Always visible */}
          <div className="relative w-full md:w-1/2 z-10">
            {/* Hide decorative image on small screens */}
            <img
              src={img1}
              alt=""
              className="hidden md:block w-full h-auto object-contain"
            />

            {/* Content positioned differently on mobile */}
            <div className="md:absolute top-0 md:top-20 left-0 md:left-5 w-full px-4 md:px-0">
              <div className="flex gap-2 flex-wrap">
                <Badge variant="outline" className="rounded-full py-1 md:py-2">
                  <div className="h-2 md:h-3 w-2 md:w-3 rounded-full bg-gray-500 mr-1 md:mr-2"></div>
                  Growth
                </Badge>
                <Badge variant="outline" className="rounded-full py-1 md:py-2">
                  <div className="h-2 md:h-3 w-2 md:w-3 rounded-full bg-yellow-500 mr-1 md:mr-2"></div>
                  Sales
                </Badge>
              </div>

              <h1 className="text-primary max-w-full text-3xl sm:text-4xl md:text-5xl lg:text-[64px] font-medium leading-tight md:leading-[120%] mt-4">
                {hero?.title}
              </h1>

              <p className="text-base md:text-[20px] max-w-full md:max-w-sm font-normal leading-normal text-[#535353] py-4 md:py-6 lg:py-10">
                {hero?.description.replace(/<[^>]*>/g, "")}
              </p>

              <Button
                variant="outline"
                className="rounded-full text-yellow-300 bg-primary mt-4 md:mt-6 mb-4 md:mb-10 text-sm md:text-base"
              >
                Get Your SalesRank Score
              </Button>

              <div className="flex gap-3 md:gap-5 flex-wrap mb-6 md:mb-0">
                <div>
                  <h1 className="text-primary text-2xl sm:text-3xl md:text-[36px] font-bold leading-normal">
                    125+
                  </h1>
                  <p className="text-primary-foreground text-sm md:text-base">
                    People joined
                  </p>
                </div>
                <div>
                  <h1 className="text-primary text-2xl sm:text-3xl md:text-[36px] font-bold leading-normal">
                    9,99%
                  </h1>
                  <p className="text-primary-foreground text-sm md:text-base">
                    Success Probability
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Image - Hidden on small screens */}
          <div className="hidden md:block w-full md:w-1/2">
            <img
              src={hero?.image}
              alt="Illustration"
              className="w-full h-auto object-contain max-h-[600px]"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
