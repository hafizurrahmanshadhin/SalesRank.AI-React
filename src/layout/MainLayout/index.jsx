import Footer from "@/components/main/shared/footer";
import Navbar from "@/components/main/shared/navbar";
import { Outlet } from "react-router";
import AOS from "aos";
import "aos/dist/aos.css"; // AOS styles
import { useEffect } from "react";

const Mainlayout = () => {
  useEffect(() => {
    // Initialize AOS globally
    AOS.init({
      duration: 800, // Animation duration
      easing: "ease-out", // Easing function for smoother transitions
      once: true, // Animation will only happen once
      offset: 200, // Trigger when 400px of the element is in view
      delay: 100, // Delay to avoid all elements animating at the same time
    });

    // Optionally, you can refresh AOS if new content is dynamically added
    window.addEventListener("load", () => {
      AOS.refresh();
    });

    return () => {
      window.removeEventListener("load", () => {
        AOS.refresh();
      });
    };
  }, []);

  return (
    <>
      <Navbar />
      <div>
        <Outlet />
      </div>
      <Footer />
    </>
  );
};

export default Mainlayout;
