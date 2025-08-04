import React, { useState, useEffect } from "react";
import faqbg from "../../.././../assets/faqbg.png";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { useGetAicoachData } from "@/hooks/aicoach.hook";

const Review = () => {
  const { aicoachdata } = useGetAicoachData();
  const reviewsData = aicoachdata?.testimonials || [];
  const [reviews, setReviews] = useState(reviewsData);
  const [api, setApi] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(1);

  useEffect(() => {
    if (!api) return;

    const onSelect = () => {
      setCurrentSlide(api.selectedScrollSnap() + 1);
    };

    api.on("select", onSelect);
    onSelect();

    return () => api.off("select", onSelect);
  }, [api]);

  return (
    <div
      style={{
        backgroundImage: `url(${faqbg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
      className="py-12"
    >
      <div className="container mx-auto">
        <Carousel setApi={setApi} className="w-full max-w-7xl mx-auto">
          <CarouselContent>
            {reviewsData.map((review, index) => (
              <CarouselItem key={review.id || index}>
                <div className="p-8">
                  <Card className="w-full h-[300px] bg-white bg-opacity-70 relative">
                    <CardContent className="flex flex-col items-center justify-center p-6">
                      <p className="text-sm md:text-4xl text-primary font-semibold text-center max-w-7xl mb-6">
                        "{review?.description.replace(/<[^>]*>/g, "")}"
                      </p>
                      {/* Avatar and Text Container - Fixed Positioning */}
                      <div className="flex flex-col sm:flex-row items-center sm:space-x-4 absolute bottom-4 left-1/4 sm:left-6">
                        <Avatar className="w-16 h-16">
                          <AvatarImage src={review.image} alt={review.name} />
                          <AvatarFallback>
                            {review.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div className="text-center sm:text-left">
                          <p className="text-sm font-medium">
                            {review.name.replace(/<[^>]*>/g, "")}
                          </p>
                          <p className="text-xs text-gray-500">
                            {review.title.replace(/<[^>]*>/g, "")}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>

          <div className="flex justify-end items-center space-x-2 absolute bottom-10 right-1/4 sm:right-40 transform -translate-y-1/2">
            <CarouselPrevious className="bg-primary text-white p-4 px-5 rounded-full shadow-md" />
            <div className="text-lg text-primary font-semibold">
              <span>{`${currentSlide
                .toString()
                .padStart(2, "0")}/${reviews.length
                .toString()
                .padStart(2, "0")}`}</span>
            </div>
            <CarouselNext className="bg-primary text-white p-4 px-5 rounded-full shadow-md" />
          </div>
        </Carousel>
      </div>
    </div>
  );
};

export default Review;
