import { useEffect, useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import { Link, useLocation } from "react-router"; // Ensure correct import
import logo from "../../../assets/logo.png";
import faqbg from "../../../assets/faqbg.png";
import { useGetNavbar } from "@/hooks/home.hook";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { navbarData } = useGetNavbar();

  // Memoize the list of navbar items to avoid recalculating on every render
  const list = useMemo(
    () => [
      { label: "Home", to: "/" },
      { label: "About", to: "/about" },
      { label: "Pricing", to: "/pricing" },
      { label: "Consulting", to: "/consulting" },
      { label: "Ai Coach", to: "/Ai-Coach" },
    ],
    []
  );

  // Dynamically set favicon only if the data changes
  useEffect(() => {
    if (navbarData?.favicon) {
      const faviconLink = document.querySelector('link[rel="icon"]');
      if (faviconLink && faviconLink.href !== navbarData.favicon) {
        faviconLink.href = navbarData.favicon;
      }
    }
  }, [navbarData?.favicon]);

  return (
    <nav className="w-full py-4" style={{ backgroundImage: `url(${faqbg})` }}>
      <div className="container mx-auto flex items-center justify-between px-4">
        <div className="flex justify-between items-center gap-20">
          <Link to="/" className="flex items-center space-x-2">
            <img
              src={navbarData?.logo || logo}
              alt="Logo"
              className="md:h-12 w-[180px] md:w-full"
              loading="lazy" // Lazy load the image for better performance
            />
          </Link>

          <ul className="hidden lg:flex space-x-6">
            {list.map((item, i) => (
              <li key={i}>
                <Link
                  to={item.to}
                  className={`text-[15px] font-semibold leading-normal transition ${
                    location.pathname === item.to
                      ? "text-[#B3A162]"
                      : "text-foreground hover:text-primary"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Get Started Button (Desktop) */}
        <div className="hidden lg:block">
          <Link to="/sign-in">
            <button className="rounded-full text-[16px] px-5 py-2 border border-black text-black font-medium hover:bg-black hover:text-white duration-300">
              Get Started
            </button>
          </Link>
        </div>

        {/* Mobile Menu (Sheet) */}
        <div className="lg:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Menu />
            </SheetTrigger>
            <SheetContent
              side="left"
              className="w-80 p-6" // Increased width and padding
              style={{ backgroundImage: `url(${faqbg})` }}
            >
              <ul className="space-y-6">
                {list.map((item, i) => (
                  <li key={i}>
                    <Link
                      to={item.to}
                      onClick={() => setIsOpen(false)}
                      className={`text-[16px] font-semibold leading-normal transition ${
                        location.pathname === item.to
                          ? "text-[#B3A162]"
                          : "text-foreground hover:text-primary"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Button
                  variant="outline"
                  className="rounded-md w-full text-[18px] px-6 py-6"
                >
                  Get Started
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
