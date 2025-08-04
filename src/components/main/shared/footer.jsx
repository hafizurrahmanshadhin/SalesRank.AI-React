import { Button } from "@/components/ui/button";
import footerbg from "../../../assets/footerbg.png";
import { MapPin, Phone, Mail } from "lucide-react";
import { useGetFooter } from "@/hooks/home.hook";
import { useState } from "react";
import { useStoreNewsletter } from "@/hooks/newsletter.hook";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
} from "react-icons/fa";

const iconMap = {
  facebook: <FaFacebookF size={20} />,
  linkedin: <FaLinkedinIn size={20} />,
  instagram: <FaInstagram size={20} />,
  twitter: <FaTwitter size={20} />,
};

const Footer = () => {
  const { footer } = useGetFooter();
  const data = footer;

  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", text: "" });

  const { mutate, isPending } = useStoreNewsletter();

  const handleSubmit = (e) => {
    e.preventDefault();
    mutate(form, {
      onSuccess: () => {
        setForm({ name: "", email: "", text: "" });
        setOpen(false);
      },
    });
  };

  return (
    <>
      <footer
        className="w-full h-auto bg-cover bg-center text-white py-16 relative bottom-0"
        style={{ backgroundImage: `url(${footerbg})` }}
        data-aos="fade-up"
      >
        <div className="container mx-auto px-6">
          {/* Call to Action */}
          <div
            className="bg-gradient-to-r from-[#103570] to-blue-600 p-6 md:p-10 lg:p-20 rounded-3xl text-center"
            data-aos="zoom-in"
          >
            <h1 className="text-white text-xl md:text-3xl lg:text-[38px] font-semibold leading-[130%]">
              Ready to Hire Smarter?
            </h1>
            <p className="text-[#B9BDC7] text-sm md:text-base font-normal leading-[160%] mt-4 font-manrope">
              Unlock Exclusive Insights - Subscribe to Our Newsletter
            </p>
            <Button
              onClick={() => setOpen(true)}
              className="bg-[#FCE38A] text-primary rounded-full mt-6 px-6 md:px-8 py-3 md:py-4 md:h-[50px] font-manrope font-semibold text-sm md:text-md hover:bg-[#fbd56d] transition"
              data-aos="fade-up"
            >
              Join Now
            </Button>
          </div>

          {/* Footer Content */}
          <div className="mt-10 lg:mt-16 flex flex-col lg:flex-row lg:justify-between gap-10">
            {/* Left Section */}
            <div className="max-w-xl text-center lg:text-left mx-auto xl:mx-0">
              <img
                src={data?.logo}
                alt="Logo"
                className="h-8 md:h-10 mx-auto lg:mx-0"
              />
              <div
                className="mt-4 text-sm text-primary-foreground hover:text-primary font-manrope max-w-[534px] leading-6"
                dangerouslySetInnerHTML={{ __html: data?.description ?? "" }}
              />
              {/* Social Media Icons */}
              <div className="mt-4 flex justify-center lg:justify-start gap-4">
                {data?.social_media?.map((item) => (
                  <a
                    key={item.id}
                    href={item.profile_link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 md:p-3 rounded-full bg-[#d2ddf5] text-primary flex items-center justify-center transition transform hover:scale-110"
                  >
                    {iconMap[item.social_media.toLowerCase()] ??
                      item.social_media.slice(0, 2).toUpperCase()}
                  </a>
                ))}
              </div>
            </div>

            {/* Navigation Links */}
            <div className="grid grid-cols-2 gap-6 md:gap-10 lg:flex lg:gap-20 text-center lg:text-left">
              <div>
                <p className="text-lg font-medium text-primary">Navigation</p>
                <ul className="mt-4 space-y-2 md:space-y-3">
                  {[
                    "Service",
                    "Agency",
                    "Case Study",
                    "Resource",
                    "Contact",
                  ].map((name, index) => (
                    <li key={index}>
                      <a
                        href="/"
                        className="text-sm md:text-base text-primary-foreground hover:text-primary transition"
                      >
                        {name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="text-lg font-medium text-primary">Licence</p>
                <ul className="mt-4 space-y-2 md:space-y-3">
                  {data?.privacy_policy && (
                    <li>
                      <a
                        href={`/${data.privacy_policy.slug}`}
                        className="text-sm md:text-base text-primary-foreground hover:text-primary transition"
                      >
                        {data.privacy_policy.title}
                      </a>
                    </li>
                  )}
                  <li>
                    <span className="text-sm md:text-base text-primary-foreground">
                      {data?.email}
                    </span>
                  </li>
                  <li>
                    <span className="text-sm md:text-base text-primary-foreground">
                      {data?.copyright_text}
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Office Location */}
            <div className="text-center lg:text-left">
              <p className="text-lg font-medium text-primary">
                Office Location
              </p>
              <div className="mt-4 flex flex-col items-center lg:items-start gap-2">
                {data?.phone_number && (
                  <div className="flex items-center gap-2">
                    <Phone size={18} className="text-primary" />
                    <p className="text-sm md:text-base text-primary-foreground hover:text-primary cursor-pointer">
                      {data.phone_number}
                    </p>
                  </div>
                )}
                {data?.email && (
                  <div className="flex items-center gap-2">
                    <Mail size={18} className="text-primary" />
                    <p className="text-sm md:text-base text-primary-foreground hover:text-primary cursor-pointer">
                      {data.email}
                    </p>
                  </div>
                )}
                {data?.address && (
                  <div className="flex items-center gap-2">
                    <MapPin size={18} className="text-primary" />
                    <p className="text-sm md:text-base text-primary-foreground hover:text-primary cursor-pointer">
                      {data.address}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="mt-5 border-t border-primary-foreground"></div>
          <div className="mt-5 text-center text-sm md:text-base text-primary-foreground hover:text-primary">
            {data?.copyright_text ??
              `© ${new Date().getFullYear()} SalesRank.AI. All Rights Reserved.`}
          </div>
        </div>
      </footer>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Join Our Newsletter</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              placeholder="Your Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            <Input
              placeholder="Your Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            <Textarea
              placeholder="Write something..."
              value={form.text}
              onChange={(e) => setForm({ ...form, text: e.target.value })}
            />
            <Button type="submit" className="text-white" disabled={isPending}>
              {isPending ? "Submitting..." : "Submit"}
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default Footer;
