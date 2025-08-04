import { Badge } from "@/components/ui/badge";
import {
  Linkedin,
  Github,
  User,
  Calendar,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import Socialx from "@/assets/socialx";

const Personalinfo = () => {
  return (
    <div>
      <h1 className="text-lg font-semibold pb-2">Personal Info</h1>

      {/* Gender */}
      <div className="flex items-center gap-2 py-2">
        <div className="bg-[#f2f3ff] h-12 w-12 rounded flex justify-center items-center">
          <User className="text-primary" />
        </div>
        <div>
          <h1 className="text-sm font-medium text-gray-500">Gender</h1>
          <p className="text-sm">Male</p>
        </div>
      </div>

      {/* Date of Birth */}
      <div className="flex items-center gap-2 py-2">
        <div className="bg-[#f2f3ff] h-12 w-12 rounded flex justify-center items-center">
          <Calendar className="text-primary" />
        </div>
        <div>
          <h1 className="text-sm font-medium text-gray-500">Date of Birth</h1>
          <p className="text-sm">May 14, 1989</p>
        </div>
      </div>

      {/* Email */}
      <div className="flex items-center gap-2 py-2">
        <div className="bg-[#f2f3ff] h-12 w-12 rounded flex justify-center items-center">
          <Mail className="text-primary" />
        </div>
        <div className="w-full max-w-[100px]">
          <h1 className="text-sm font-medium text-gray-500">Email Address</h1>
          <p className="text-sm truncate text-ellipsis overflow-hidden whitespace-nowrap">
            ethan@example.com
          </p>
        </div>
      </div>

      {/* Phone */}
      <div className="flex items-center gap-2 py-2">
        <div className="bg-[#f2f3ff] h-12 w-12 rounded flex justify-center items-center">
          <Phone className="text-primary" />
        </div>
        <div>
          <h1 className="text-sm font-medium text-gray-500">Phone Number</h1>
          <p className="text-sm">+1 555-0123</p>
        </div>
      </div>

      {/* Address */}
      <div className="flex items-center gap-2 py-2">
        <div className="bg-[#f2f3ff] h-12 w-12 rounded flex justify-center items-center">
          <MapPin className="text-primary" />
        </div>
        <div>
          <h1 className="text-sm font-medium text-gray-500">Address</h1>
          <p className="text-sm">342 Oak Lane, Chicago, IL 60601</p>
        </div>
      </div>

      {/* Social Links */}
      <h1 className="text-lg font-semibold pt-4">Social Links</h1>
      <div className="py-2 flex gap-2 border-b">
        <div className="h-12 w-12 rounded-full bg-[#FEF2C9] flex justify-center items-center">
          <Linkedin />
        </div>
        <div className="h-12 w-12 rounded-full bg-[#FEF2C9] flex justify-center items-center">
          <Github />
        </div>
        <div className="h-12 w-12 rounded-full bg-[#FEF2C9] flex justify-center items-center">
          <Socialx />
        </div>
      </div>
    </div>
  );
};

export default Personalinfo;
