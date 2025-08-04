import { useState, useEffect, useCallback, useRef } from "react";
import { gsap } from "gsap";
import faqbg from "../../../../assets/faqbg.png";
import img from "../../../../assets/homebg2.png";
import { Button } from "@/components/ui/button";
import { useGetHomeData } from "@/hooks/home.hook";

const Marketing = () => {
  const [tabs, setTabs] = useState([]);
  const [activeTab, setActiveTab] = useState(null);
  const { homedata } = useGetHomeData();

  // Refs for horizontal scroll functionality
  const sectionRef = useRef(null);
  const containerRef = useRef(null);
  const isHovering = useRef(false);
  const scrollTweenRef = useRef(null);

  useEffect(() => {
    const data = homedata?.feature_blocks;
    if (!data || !data.images || !data.blocks) return;

    const allImages = data.images;

    // Memoizing the tab data to prevent unnecessary recalculations
    const tabData = [
      {
        name: "All Work",
        count: data.all_work,
        images: allImages,
      },
      ...data.blocks.map((block, index) => {
        const start = index * block.count;
        const end = start + block.count;
        return {
          name: block.category,
          count: block.count,
          images: allImages.slice(start, end),
        };
      }),
    ];

    setTabs(tabData);
    setActiveTab(tabData[0]);
  }, [homedata]);

  // Horizontal scroll effect
  useEffect(() => {
    const section = sectionRef.current;
    const container = containerRef.current;

    if (!section || !container || !activeTab?.images?.length) return;

    const handleMouseEnter = () => {
      isHovering.current = true;
    };

    const handleMouseLeave = () => {
      isHovering.current = false;
    };

    const handleWheel = (e) => {
      if (!isHovering.current) return;

      e.preventDefault();
      e.stopPropagation();

      // Kill any existing tween
      if (scrollTweenRef.current) {
        scrollTweenRef.current.kill();
        scrollTweenRef.current = null;
      }

      // Get current scroll position
      const currentX = gsap.getProperty(container, "x") || 0;

      // Calculate new position
      const deltaY = e.deltaY;
      const scrollSpeed = 2.5;
      const newX = currentX - deltaY * scrollSpeed;

      // Calculate proper scroll limits
      const containerWidth = container.getBoundingClientRect().width;
      const sectionWidth = section.getBoundingClientRect().width;
      const maxScroll = -(containerWidth - sectionWidth);

      // Only apply horizontal scroll if there's content to scroll
      if (containerWidth <= sectionWidth) return;

      // Clamp the scroll position
      const clampedX = Math.max(Math.min(newX, 0), maxScroll);

      // Only animate if the position actually changes
      if (Math.abs(clampedX - currentX) > 0.1) {
        scrollTweenRef.current = gsap.to(container, {
          x: clampedX,
          duration: 0.8,
          ease: "power2.out",
          onComplete: () => {
            scrollTweenRef.current = null;
          },
        });
      }
    };

    // Add event listeners
    section.addEventListener("mouseenter", handleMouseEnter);
    section.addEventListener("mouseleave", handleMouseLeave);
    section.addEventListener("wheel", handleWheel, { passive: false });

    // Cleanup
    return () => {
      section.removeEventListener("mouseenter", handleMouseEnter);
      section.removeEventListener("mouseleave", handleMouseLeave);
      section.removeEventListener("wheel", handleWheel);
      if (scrollTweenRef.current) {
        scrollTweenRef.current.kill();
        scrollTweenRef.current = null;
      }
    };
  }, [activeTab]);

  const handleTabChange = useCallback((tab) => {
    // Kill any ongoing scroll animation first
    if (scrollTweenRef.current) {
      scrollTweenRef.current.kill();
      scrollTweenRef.current = null;
    }

    // Set the new active tab
    setActiveTab(tab);

    // Reset scroll position immediately without animation
    if (containerRef.current) {
      gsap.set(containerRef.current, { x: 0 });
    }
  }, []);

  if (!activeTab) return null;

  return (
    <div
      style={{ backgroundImage: `url(${faqbg})` }}
      className="bg-cover py-10"
    >
      <div className="container mx-auto px-2 md:px-5">
        <div
          className="bg-cover bg-no-repeat p-5 py-10 lg:p-16 rounded-3xl shadow-lg text-center"
          style={{ backgroundImage: `url(${img})` }}
          data-aos="zoom-in"
        >
          <h1 className="text-white font-manrope text-xl text-left md:text-center sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-semibold leading-[130%] tracking-[-1.44px] max-w-7xl mx-auto">
            Real-world examples of how we have helped companies achieve their
            marketing objectives.
          </h1>

          <div className="flex items-center justify-center">
            <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2 md:gap-4 my-4 md:my-8">
              {tabs.map((tab, index) => (
                <Button
                  key={`${tab.name}-${index}`}
                  onClick={() => handleTabChange(tab)}
                  className={`rounded-full border text-xs sm:text-sm md:text-base w-full lg:w-[230px] md:h-[48px] px-5 py-4 transition-all ${
                    activeTab.name === tab.name
                      ? "bg-[#FCE38A] text-primary hover:text-primary hover:bg-[#FCE38A] border-[#FCE38A]"
                      : "bg-transparent text-white hover:bg-[#FCE38A] hover:text-primary hover:border-[#FCE38A]"
                  }`}
                  data-aos="fade-up"
                  data-aos-delay={`${index * 200}`}
                >
                  {tab.name}{" "}
                  <span className="hidden md:block">[{tab.count}]</span>
                </Button>
              ))}
            </div>
          </div>
          <div
            ref={sectionRef}
            className="mt-20 overflow-hidden cursor-grab active:cursor-grabbing"
            data-aos="fade-up"
            style={{ touchAction: "pan-y" }} // Allow vertical touch scrolling
          >
            <div
              ref={containerRef}
              className="flex gap-6 w-max px-2 items-center justify-center"
              key={activeTab.name}
            >
              {activeTab?.images.map((image, index) => (
                <div
                  key={`${activeTab.name}-${index}`}
                  className="min-w-[25rem] rounded-lg"
                  data-aos="zoom-in"
                  data-aos-delay={`${index * 100}`}
                >
                  <img
                    src={image}
                    alt={`Image ${index + 1}`}
                    className="w-[72%] sm:w-full md:w-[460px] h-auto md:h-[29rem] object-cover rounded-lg transition-transform duration-300"
                    draggable={false}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Marketing;
