import React, { useState } from "react";
import { Badge } from "@/components/ui/badge";
import faqbg from "../../../../assets/faqbg.png";
import img1 from "../../../../assets/evaluation1.png";
import img2 from "../../../../assets/evaluation2.png";
import img3 from "../../../../assets/evaluation3.png";
import { useGetConsultingData } from "@/hooks/consulting.hook";

// Utility to remove HTML tags
const stripHtml = (html) => html.replace(/<[^>]+>/g, "");

// Utility to truncate a string to N words
const truncateWords = (text, wordCount) => {
  return text.split(" ").slice(0, wordCount).join(" ") + "...";
};

const Evaluation = () => {
  const { consultingdata } = useGetConsultingData();
  const lists = consultingdata?.sales_evaluation?.list;

  const [expandedIndexes, setExpandedIndexes] = useState([]);

  const toggleExpand = (index) => {
    setExpandedIndexes((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  return (
    <div style={{ backgroundImage: `url(${faqbg})` }} className="py-10">
      <div className="container">
        <div>
          <Badge className="rounded-full bg-white py-2 px-5">
            <div className="h-3 w-3 rounded-full bg-yellow-500 mr-2"></div>
            What we measure
          </Badge>
          <h1 className="text-primary text-[30px] md:text-[64px] font-normal leading-[120%] max-w-4xl">
            {consultingdata?.sales_evaluation?.title}
          </h1>
        </div>

        <div className="py-2 md:py-10 flex flex-wrap justify-between gap-5">
          <div>
            <div className="py-10 grid grid-rows-1 md:grid-rows-2 lg:grid-rows-3">
              {lists?.map((card, index) => {
                const plainText = stripHtml(card.description);
                const isExpanded = expandedIndexes.includes(index);
                const displayText = isExpanded
                  ? plainText
                  : truncateWords(plainText, 10);

                return (
                  <div key={index} className="p-6 max-w-lg relative">
                    <h1 className="text-primary text-[24px] font-semibold mb-4">
                      {card.title}
                    </h1>
                    <div className="flex justify-between items-center gap-4">
                      <p className="text-[#535353] text-[18px] leading-relaxed">
                        {displayText}
                      </p>
                      <img
                        src={img3}
                        alt={card.title}
                        onClick={() => toggleExpand(index)}
                        className="w-10 h-10 object-contain cursor-pointer"
                        title={isExpanded ? "Show less" : "Show more"}
                      />
                    </div>
                    <div className="border-b border-gray-300 mt-4 w-[70%] absolute right-0"></div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap gap-5">
            <div>
              <img src={img1} alt="evaluation 1" />
            </div>
            {/* Optional second image */}
            {/* <div>
              <img src={img2} alt="evaluation 2" />
            </div> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Evaluation;
