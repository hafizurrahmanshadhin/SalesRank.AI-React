import { Badge } from "@/components/ui/badge";
import { GraduationCap } from "lucide-react";

const data = {
  overview: {
    title: "Overview",
    description:
      "Ethan is an experienced Network Engineer with a proven track record in designing, implementing, and managing secure and efficient corporate networks. His expertise includes advanced knowledge in network security, system troubleshooting, and deployment of complex network infrastructure.",
  },
  experiences: [
    {
      company: "TechSolutions Inc.",
      role: "Network Engineer",
      duration: "January 2020 - Present",
      responsibilities: [
        "Managed and maintained a network for a large corporate office with over 500 employees.",
        "Implemented new security protocols that reduced system vulnerabilities by 40%.",
      ],
    },
    {
      company: "NetGrowth Technologies",
      role: "Junior Network Engineer",
      duration: "June 2016 - December 2019",
      responsibilities: [
        "Assisted in the rollout of a new company-wide email system, enhancing communication efficiency.",
        "Supported network upgrade projects that improved system uptime and performance.",
      ],
    },
  ],
  education: [
    {
      institution: "University of Illinois at Urbana-Champaign",
      degree: "B.S. in Computer Science",
      duration: "2011 - 2015",
    },
    {
      institution: "Cisco Networking Academy",
      degree: "Certified Network Associate (CCNA)",
      duration: "2015 - 2016",
    },
  ],
  skills: [
    "Network Security",
    "System Troubleshooting",
    "Network Infrastructure Management",
    "Cisco Systems Expertise",
  ],
  certifications: [
    "Certified Network Associate (CCNA)",
    "Certified Network Professional (CCNP)",
  ],
};

const Section = ({ title, children }) => (
  <div className="border-b border-gray-200 py-6 px-4 sm:px-6 md:px-8">
    <h2 className="text-primary text-lg font-semibold mb-4">{title}</h2>
    {children}
  </div>
);

const Overview = () => {
  return (
    <div className="max-w-4xl mx-auto bg-white rounded-lg  overflow-hidden">
      {/* Overview */}
      <Section title={data.overview.title}>
        <p className="text-gray-700 text-[15px] leading-relaxed">
          {data.overview.description}
        </p>
      </Section>

      {/* Experience */}
      <Section title="Experience">
        <div className="space-y-6">
          {data.experiences.map((exp, index) => (
            <div key={index} className="flex gap-4">
              <div className="h-12 w-12 rounded-full bg-yellow-300 flex justify-center items-center font-bold text-gray-800">
                {exp.company.charAt(0).toUpperCase()}
              </div>
              <div className="flex-1">
                <h3 className="text-base font-semibold text-primary">
                  {exp.company}
                </h3>
                <p className="text-sm text-gray-500 mb-1">
                  {exp.role} &middot; {exp.duration}
                </p>
                <ul className="list-disc list-inside space-y-1 text-sm text-gray-700">
                  {exp.responsibilities.map((task, i) => (
                    <li key={i}>{task}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Education */}
      <Section title="Education">
        <div className="space-y-4">
          {data.education.map((edu, index) => (
            <div key={index} className="flex gap-4">
              <div className="h-10 w-10 rounded-full bg-indigo-100 flex justify-center items-center text-indigo-700">
                <GraduationCap size={18} />
              </div>
              <div>
                <h4 className="font-medium text-gray-900">{edu.institution}</h4>
                <p className="text-sm text-gray-600">
                  {edu.degree} &middot; {edu.duration}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Skills */}
      <Section title="Skills">
        <div className="flex flex-wrap gap-2">
          {data.skills.map((skill, index) => (
            <Badge
              key={index}
              className="bg-indigo-50 text-indigo-700 hover:text-white text-sm px-3 py-1"
            >
              {skill}
            </Badge>
          ))}
        </div>
      </Section>

      {/* Certifications */}
      <Section title="Certifications">
        <div className="space-y-3">
          {data.certifications.map((cert, index) => (
            <div key={index} className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-gray-100 flex items-center justify-center font-semibold text-gray-700">
                {cert.charAt(0)}
              </div>
              <p className="text-sm font-medium text-gray-800">{cert}</p>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
};

export default Overview;
