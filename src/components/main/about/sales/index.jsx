import faqbg from "../../../../assets/faqbg.png";
import person from "../../../../assets/person.png";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MoveRight } from "lucide-react";
import PlusSVG from "@/assets/PlusSVG";

// Static Card Components
const SalesCard1 = () => {
  return (
    <Card className="max-w-sm w-full bg-transparent border-0">
      <CardHeader>
        <CardTitle>
          <div className="flex items-center gap-5">
            <div className="flex -space-x-4 items-center">
              {[...Array(4)].map((_, index) => (
                <img
                  key={index}
                  className="w-12 h-12 border-2 border-white rounded-full"
                  src={person}
                  alt="Person"
                />
              ))}

              <span>
                <PlusSVG />
              </span>
            </div>
            <p className="text-[35px] font-medium leading-normal text-[#F6EFE9]">
              84K+
            </p>
          </div>
        </CardTitle>
      </CardHeader>

      <CardContent>
        <p className="text-[#F6EFE9] text-[20px] font-normal leading-[35px]">
          Lorem ipsum dolor sit amettes consectetur adipiscing elit
        </p>
      </CardContent>

      <CardFooter>
        <Button className="border border-white bg-transparent rounded-full text-[#F6EFE9] hover:text-white flex gap-10 justify-between truncate h-[50px] pl-6 hover:border-black text-[18px] font-manrope pr-2">
          Join Now
          <span className="h-8 w-8 bg-[#F6EFE9] text-black p-2 flex justify-center items-center rounded-full">
            <MoveRight />
          </span>
        </Button>
      </CardFooter>
    </Card>
  );
};

const SalesCard2 = () => {
  return (
    <Card className="max-w-sm w-full bg-transparent border-0">
      <CardHeader>
        <CardTitle>
          <div
            className="p-20 rounded-xl"
            style={{ backgroundColor: "#C4C4C4" }}
          ></div>
        </CardTitle>
      </CardHeader>

      <CardContent>
        <p className="text-[#F6EFE9] text-[20px] font-normal font-manrope leading-[35px]">
          Comprehensive Sales Person Tailored to Your Business’s Needs.
        </p>
      </CardContent>
    </Card>
  );
};

const SalesCard3 = () => {
  return (
    <Card className="max-w-sm w-full bg-transparent border-0">
      <CardHeader>
        <CardTitle>
          <p className="text-[35px] md:text-[46px] lg:text-[64px] font-manrope font-bold leading-normal text-[#F6EFE9]">
            14K+
          </p>
        </CardTitle>
      </CardHeader>

      <CardContent>
        <p className="text-[#F6EFE9] text-[20px] font-normal font-manrope leading-[35px]">
          Where Sales Performance Meets Business Growth.
        </p>
      </CardContent>

      <CardFooter>
        <Button className="border border-white bg-transparent rounded-full text-[#F6EFE9] hover:bg-[#fce38a] hover:border-[#fce38a] hover:text-primary flex gap-10 justify-between truncate px-5 h-[45px]">
          More Sales, More Growth, Powered by AI.
        </Button>
      </CardFooter>
    </Card>
  );
};

// Main Sales Component
const Sales = () => {
  return (
    <div
      style={{ backgroundImage: `url(${faqbg})` }}
      className="bg-cover bg-center"
    >
      <div className="container lg:py-10">
        <div className="bg-gradient-to-r from-[#103570] to-blue-600 rounded-3xl p-2 md:p-10">
          <div className="flex flex-wrap justify-between gap-5">
            {/* Static Sales Cards */}
            <SalesCard1 />
            <SalesCard2 />
            <SalesCard3 />
          </div>

          <div className="border border-[#dad8e7] mx-auto mt-6 mb-10 md:mb-20"></div>

          <div className="flex flex-col md:flex-row justify-between items-center md:items-end gap-5">
            <h1 className="text-[#F6EFE9] text-xl lg:text-[42px] xl:text-[46px] 2xl:text-[64px] leading-tight font-manrope max-w-[816px]">
              Passionate About Sales, Dedicated to Performance.
            </h1>

            <Button className="bg-[#FCE38A] hover:text-white pl-8 pr-2 rounded-full text-primary flex gap-8 justify-between h-[40px] md:h-[50px] lg:h-[60px] hover:bg-primary">
              <span className="text-lg lg:text-[21px] font-manrope">
                Explore Now
              </span>
              <span className="w-9 h-9 md:h-11 md:w-11 bg-primary text-white p-2 flex justify-center items-center rounded-full">
                <MoveRight size={26} />
              </span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sales;
