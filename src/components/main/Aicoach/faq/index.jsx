import { useGetAicoachData } from "@/hooks/aicoach.hook";
import faqbg from "../../.././../assets/faqbg.png";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const Faq = () => {
  const { aicoachdata } = useGetAicoachData();
  console.log({ aicoachdata });
  const faqdata = aicoachdata?.collaboration;
  const faqs = aicoachdata?.collaboration?.faqs || [];
  return (
    <>
      <div style={{ backgroundImage: `url(${faqbg})` }}>
        <div className="container py-10 ">
          <div className="flex flex-col md:flex-row justify-between">
            <div>
              <h2 className="text-primary text-[24px] max-w-[12rem] font-normal leading-normal tracking-[-0.24px]">
                {faqdata?.title}
              </h2>
            </div>
            <div>
              <h1 className="text-primary text-4xl md:text-[60px] max-w-4xl font-normal leading-[120%] tracking-[-0.6px]">
                {" "}
                {faqdata?.description.replace(/<[^>]*>/g, "")}
              </h1>
            </div>
          </div>

          <div className="py-5">
            <Accordion type="single" collapsible defaultValue="item-0">
              {faqs.map((item, id) => (
                <AccordionItem key={id} value={`item-${id}`}>
                  <AccordionTrigger className="font-medium text-lg text-primary py-4 px-6 rounded-lg hover:bg-primary/10 transition">
                    {item?.question}
                  </AccordionTrigger>
                  <AccordionContent className="px-6 py-4 text-sm sm:text-base text-[#335386] leading-[180%]">
                    {item?.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </>
  );
};

export default Faq;
