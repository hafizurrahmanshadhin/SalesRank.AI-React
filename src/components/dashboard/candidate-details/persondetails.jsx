import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Linkedin,
  Github,
  Phone,
  Mail,
  MapPin,
  Calendar,
  User,
} from "lucide-react";
import Socialx from "@/assets/socialx";
import Personicon from "@/assets/personicon";
import Experenceicon from "@/assets/experenceicon";

const mockCandidateData = {
  name: "Ethan Taylor",
  status: "Awaiting Interview",
  match: 50,
  experience: 5,
  appliedDate: "September 25, 2030",
  appliedVia: "LinkedIn",
  gender: "Male",
  dob: "May 14, 1989",
  email: "ethan.taylor@example.com",
  phone: "+1 555-0123",
  address: "342 Oak Lane, Chicago, IL 60601",
  languages: [
    { name: "English", level: "Fluent" },
    { name: "Spanish", level: "Intermediate" },
  ],
  interests: ["Hiking", "Gardening", "Photography"],
};

const Persondetails = ({ candidateId }) => {
  const [candidate, setCandidate] = useState(null);

  useEffect(() => {
    // Replace this mock with an API call like useQuery or fetch()
    setCandidate(mockCandidateData);
  }, [candidateId]);

  if (!candidate) return <p>Loading...</p>;

  return (
    <div className="p-4">
      {/* Top Section */}
      <div className="flex flex-col items-center text-center border-b pb-6 gap-4">
        <div className="h-20 w-20 rounded-full bg-slate-400" />
        <h1 className="text-lg font-semibold">{candidate.name}</h1>
        <Badge variant="secondary">{candidate.status}</Badge>

        <div className="bg-gray-100 rounded-lg w-full max-w-md px-4 py-3 flex justify-between">
          <div>
            <p className="flex  gap-2 justify-center items-center text-black">
              <Personicon />
              {candidate.match}% <span className="text-[#6d6e75]">matched</span>
            </p>
            <p className="text-sm text-muted font-thin">Matched</p>
          </div>
          <div>
            <p className="flex  gap-2 justify-center items-center text-black">
              <Experenceicon />
              {candidate.experience} <p className="text-sm ">Years </p>
            </p>
          </div>
        </div>

        <p className="text-sm text-[#6D6E75] max-w-xs">
          Applied on{" "}
          <span className="font-medium text-blue-950">
            {candidate.appliedDate}
          </span>{" "}
          via{" "}
          <span className="font-medium text-blue-950">
            {candidate.appliedVia}
          </span>
        </p>

        <div className="flex gap-3 items-center">
          <div className="h-10 w-10 rounded-full bg-[#f3f3f3] flex justify-center items-center text-sm font-medium">
            CV
          </div>
          <div className="h-10 w-10 rounded-full bg-[#f3f3f3] flex justify-center items-center text-sm font-medium">
            PRT
          </div>
          <Button size="sm" className="text-white">
            Schedule Interview
          </Button>
        </div>
      </div>

      {/* Personal Info Section */}
      <div className="pt-6 space-y-6">
        <h2 className="text-lg font-semibold">Personal Info</h2>
        <div className="space-y-4">
          <InfoItem label="Gender" value={candidate.gender} icon={<User />} />
          <InfoItem
            label="Date of Birth"
            value={candidate.dob}
            icon={<Calendar />}
          />
          <InfoItem
            label="Email Address"
            value={candidate.email}
            icon={<Mail />}
          />
          <InfoItem
            label="Phone Number"
            value={candidate.phone}
            icon={<Phone />}
          />
          <InfoItem
            label="Address"
            value={candidate.address}
            icon={<MapPin />}
          />
        </div>

        {/* Social Icons */}
        <div className="flex gap-4 py-2 border-y">
          <SocialIcon icon={<Linkedin size={20} />} />
          <SocialIcon icon={<Github size={20} />} />
          <SocialIcon icon={<Socialx />} />
        </div>

        {/* Languages */}
        <div>
          <h3 className="text-primary font-semibold text-base mb-2">
            Languages
          </h3>
          <div className="flex flex-wrap gap-2">
            {candidate.languages.map((lang, index) => (
              <div
                key={index}
                className="bg-[#F2F3FF] rounded-xl py-1 px-3 text-sm flex gap-2 items-center"
              >
                <span className="font-semibold">{lang.name}</span>
                <span className="text-gray-600 border-l pl-2">
                  {lang.level}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Interests */}
        <div>
          <h3 className="text-primary font-semibold text-base mb-2">
            Interests
          </h3>
          <div className="flex flex-wrap gap-2">
            {candidate.interests.map((interest, i) => (
              <Badge key={i} className="bg-[#F2F3FF] text-sm hover:text-white">
                {interest}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// Reusable Info Item
const InfoItem = ({ label, value, icon }) => (
  <div className="flex items-center gap-3">
    <div className="bg-[#F2F3FF] h-10 w-10 flex items-center justify-center rounded-lg">
      {icon}
    </div>
    <div>
      <p className="text-sm font-medium">{label}</p>
      <p className="text-sm text-gray-600">{value}</p>
    </div>
  </div>
);

// Reusable Social Icon
const SocialIcon = ({ icon }) => (
  <div className="h-10 w-10 rounded-full bg-[#FEF2C9] flex justify-center items-center hover:scale-105 transition">
    {icon}
  </div>
);

export default Persondetails;
