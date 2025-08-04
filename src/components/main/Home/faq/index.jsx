import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useGetHomeData } from "@/hooks/home.hook";

const Faq = () => {
  const { homedata } = useGetHomeData();
  const faqdata = homedata?.sales_rank_ai;
  const [showAll, setShowAll] = useState(false);

  const faqs = faqdata?.faqs || [];
  const visibleFaqs = showAll ? faqs : faqs.slice(0, 3);

  return (
    <div className="relative py-16 lg:py-14 rounded-[500px]" data-aos="fade-up">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-[linear-gradient(83deg,_transparent_0%,_transparent_50%,_#FF6FB9_50%,_#6797FF_100%)] filter blur-[500px] z-[-1]" />

      {/* Content */}
      <div
        className="bg-white/80 rounded-3xl sm:p-8 container mx-auto md:px-6 py-16 shadow-lg backdrop-blur-md relative z-10"
        data-aos="zoom-in"
      >
        <div className="lg:flex gap-16 xl:gap-24 justify-between">
          {/* Left Section */}
          <div className="lg:w-[40%] px-5" data-aos="fade-right">
            <h1 className="text-primary max-w-md text-xl sm:text-3xl md:text-4xl 2xl:text-5xl font-manrope font-semibold leading-[130%] tracking-[-1.44px]">
              {faqdata?.title}
            </h1>
            <p className="text-[#335386] max-w-2xl py-5 text-sm sm:text-base font-medium font-manrope">
              <span
                dangerouslySetInnerHTML={{ __html: faqdata?.description }}
              ></span>
            </p>

            <div className="mt-6 flex gap-6 justify-center lg:justify-start items-center">
              {!showAll && (
                <Button
                  variant="outline"
                  className="rounded-full text-[16px] px-5 py-5 border-primary hover:bg-primary hover:text-white"
                  onClick={() => setShowAll(true)}
                  data-aos="fade-up"
                >
                  More Questions
                </Button>
              )}
              <p
                className="text-primary hover:text-primary-foreground cursor-pointer underline font-semibold"
                data-aos="fade-up"
              >
                Contact Us
              </p>
            </div>
          </div>

          {/* Right Section (Accordion) */}
          <div
            className="lg:w-[60%] mt-8 lg:mt-0 space-y-8"
            data-aos="fade-left"
          >
            <Accordion type="single" collapsible defaultValue="item-0">
              {visibleFaqs.map((item, id) => (
                <AccordionItem key={id} value={`item-${id}`} data-aos="fade-up">
                  <AccordionTrigger className="text-base md:text-2xl font-manrope font-semibold text-primary py-4 px-6 rounded-lg transition hover:no-underline">
                    {item?.question}
                  </AccordionTrigger>
                  <AccordionContent className="px-6 py-4 text-sm sm:text-base text-[#335386] font-manrope font-medium leading-[180%]">
                    {item?.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Faq;
