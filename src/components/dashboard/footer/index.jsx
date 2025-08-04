import { Facebook, Linkedin, Youtube, Instagram } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-white border-t mt-10 py-6 px-5">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-gray-600">
        {/* Left: Copyright & Links */}
        <div className="flex flex-col md:flex-row items-center gap-4 md:gap-10">
          <p className="text-center md:text-left">
            © {new Date().getFullYear()}{" "}
            <span className="font-semibold text-primary">SalesRankAi</span>. All
            rights reserved.
          </p>

          <ul className="flex flex-wrap justify-center gap-4">
            <li className="hover:underline cursor-pointer">Privacy Policy</li>
            <li className="hover:underline cursor-pointer">
              Terms & Conditions
            </li>
            <li className="hover:underline cursor-pointer">Contact</li>
          </ul>
        </div>

        {/* Right: Social Icons */}
        <div className="flex gap-4 text-gray-500">
          <a
            href="#"
            aria-label="Facebook"
            className="hover:text-blue-600 transition"
          >
            <Facebook size={20} />
          </a>
          <a
            href="#"
            aria-label="LinkedIn"
            className="hover:text-blue-700 transition"
          >
            <Linkedin size={20} />
          </a>
          <a
            href="#"
            aria-label="YouTube"
            className="hover:text-red-600 transition"
          >
            <Youtube size={20} />
          </a>
          <a
            href="#"
            aria-label="Instagram"
            className="hover:text-pink-500 transition"
          >
            <Instagram size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
