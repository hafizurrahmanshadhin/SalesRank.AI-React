import img from "../../../../assets/homebg2.png";
import img1 from "../../../../assets/home1.png";
import faqbg from "../../.././../assets/faqbg.png";
import { useGetHomeData } from "@/hooks/home.hook";

import user1 from "../../../../assets/user1.png";
import user2 from "../../../../assets/user2.png";
import user3 from "../../../../assets/user3.png";
import user4 from "../../../../assets/user4.png";

const Delivery = () => {
  const { homedata } = useGetHomeData();

  const videobanner = homedata?.video_banner_section;

  return (
    <div style={{ backgroundImage: `url(${faqbg})` }}>
      <div className="container mx-auto px-6 py-10 md:py-16">
        <div className="flex flex-col lg:flex-row gap-5 sm:gap-10 lg:gap-20">
          {/* Left Section */}
          <div className="lg:w-[50%]" data-aos="fade-up">
            <h1 className="text-primary text-2xl md:text-3xl 2xl:text-5xl font-semibold 2xl:leading-[65px]">
              {videobanner?.title}
            </h1>
          </div>

          {/* Right Section */}
          <div
            className="lg:w-[50%] text-[#878C91] text-sm sm:text-base xl:text-lg md:leading-[180%] font-manrope font-medium"
            dangerouslySetInnerHTML={{ __html: videobanner?.description }}
            data-aos="fade-up"
          ></div>
        </div>

        {/* Image Section with Grid Layout */}
        {/* <div className="grid grid-cols-12 gap-5 mt-10">
          <div
            className="col-span-12 lg:col-span-4 h-full relative rounded-3xl"
            data-aos="zoom-in"
          >
            <img
              src={img}
              alt="Delivery Image 1"
              className="w-full h-full rounded-3xl"
            />
            <div className="absolute top-5 left-10">
              <div className="flex items-center">
                <h1 className="inline mr-1 text-3xl sm:text-4xl md:text-7xl xl:text-6xl text-white font-bold font-manrope">
                  920
                </h1>
                <span className="font-bold text-3xl sm:text-4xl md:text-5xl xl:text-6xl text-[#FCE38A] -mt-2">
                  +
                </span>
              </div>
              <div>
                <h1 className="text-[#878C91] font-manrope text-sm md:text-[18px] font-medium mt-2">
                  People hired with superbly
                </h1>
              </div>
            </div>
          
            <div className="absolute bottom-5 gap-2 w-full flex items-center justify-center">
              {[user1, user2, user3, user4].map((profile, index) => (
                <img
                  key={index}
                  src={profile}
                  alt="Profile"
                  className="w-10 h-10 lg:w-9 lg:h-9 xl:h-10 xl:w-10 md:w-16 md:h-16 rounded-full border border-[#808b9c] object-cover object-center"
                />
              ))}
              <div className="h-10 w-10  md:w-16 md:h-16 flex items-center justify-center text-primary font-bold text-lg">
                <span className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl -mt-3 font-bold text-white">
                  +
                </span>
              </div>
            </div>
          </div>
          <div
            className="col-span-12 lg:col-span-8 h-full relative"
            data-aos="fade-left"
          >
            <img src={img1} alt="Delivery Image 2" className="w-full h-full " />
            <div className="absolute inset-0 flex items-center justify-center">
              <h1 className="text-white text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-normal uppercase tracking-widest md:tracking-[25px]">
                HOW WE WORK
              </h1>
            </div>
          </div>
        </div> */}
      </div>
    </div>
  );
};

export default Delivery;
