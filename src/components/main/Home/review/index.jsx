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
import { useGetHomeData } from "@/hooks/home.hook";

const Review = () => {
  const { homedata } = useGetHomeData();
  const testimonial = homedata?.testimonials || [];

  const [reviews, setReviews] = useState(testimonial);
  const [api, setApi] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(1);

  useEffect(() => {
    setReviews(testimonial);
  }, [testimonial]);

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
      className="py-16"
    >
      <div className="container mx-auto sm:px-4">
        <Carousel setApi={setApi} className="w-full max-w-5xl mx-auto relative">
          <CarouselContent>
            {reviews.map((review, index) => (
              <CarouselItem key={review.id || index}>
                <div
                  className="sm:px-4"
                  data-aos="fade-up" // Add AOS animation here
                  data-aos-delay="200" // Optional: delay for animation
                >
                  <Card className="bg-opacity-90 overflow-hidden border-none">
                    <CardContent className="p-0 md:p-8 min-h-[320px] relative flex flex-col justify-between w-full">
                      {/* Description */}
                      <p className="w-full text-base md:text-2xl lg:text-3xl xl:text-[36px] xl:leading-snug font-manrope text-primary font-medium text-left mb-10 md:mb-20 leading-relaxed mx-auto">
                        <span
                          dangerouslySetInnerHTML={{
                            __html: review.description,
                          }}
                        />
                      </p>

                      {/* Avatar - bottom left */}
                      <div className="absolute bottom-6 left-6 flex items-center gap-4 flex-col md:flex-row">
                        <Avatar className="w-14 h-14">
                          <AvatarImage src={review.image} alt={review.name} />
                          <AvatarFallback>
                            {review.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div className="text-left">
                          <p className="text-base font-semibold">
                            {review.name}
                          </p>
                          <p className="text-sm text-gray-600">
                            {review.title}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>

          {/* Fixed Navigation Controls - Inside carousel but positioned absolutely */}
          <div
            className="absolute bottom-6 right-10 flex items-center gap-2 z-10"
            data-aos="fade-up" // Optional: Apply fade-up animation to controls
          >
            <CarouselPrevious className="px-2 w-14 h-9 rounded-full bg-transparent text-primary border-primary hover:bg-primary hover:text-white static transform-none" />
            <span className="text-primary font-medium text-sm px-2">
              {`${String(currentSlide).padStart(2, "0")}/${String(
                reviews.length
              ).padStart(2, "0")}`}
            </span>
            <CarouselNext className="px-2 w-14 h-9 rounded-full bg-transparent text-primary border-primary hover:bg-primary hover:text-white static transform-none" />
          </div>
        </Carousel>
      </div>
    </div>
  );
};

export default Review;
