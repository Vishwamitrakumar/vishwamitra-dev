
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaGithub,
} from "react-icons/fa";

import {
  SiTailwindcss,
  SiTypescript,
  SiNextdotjs,
  SiExpress,
  SiMongodb,
  SiMysql,
} from "react-icons/si";

const techStack = [
  {
    name: "HTML",
    icon: <FaHtml5 className="text-orange-500" />,
  },
  {
    name: "CSS3",
    icon: <FaCss3Alt className="text-blue-500" />,
  },
  {
    name: "Tailwind CSS",
    icon: <SiTailwindcss className="text-cyan-400" />,
  },
  {
    name: "JavaScript",
    icon: <FaJs className="text-yellow-400" />,
  },
  {
    name: "TypeScript",
    icon: <SiTypescript className="text-blue-400" />,
  },
  {
    name: "React.js",
    icon: <FaReact className="text-cyan-400" />,
  },
  {
    name: "Next.js",
    icon: <SiNextdotjs className="text-white" />,
  },
  {
    name: "Node.js",
    icon: <FaNodeJs className="text-green-500" />,
  },
  {
    name: "Express.js",
    icon: <SiExpress className="text-gray-300" />,
  },
  {
    name: "MongoDB",
    icon: <SiMongodb className="text-green-500" />,
  },
  {
    name: "SQL",
    icon: <SiMysql className="text-yellow-400" />,
  },
  {
    name: "Git & GitHub",
    icon: <FaGithub className="text-white" />,
  },
];

export default function TechStack() {
  return (
    <section className="bg-[#040816] py-1 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Parent Container */}
        <div
          className="
    group
    bg-[#071122]
    border border-[#0F1E38]
    rounded-xl

    flex
    flex-col
    
    p-4
    
    transition-all
    duration-300

    hover:border-[#1E40AF]
    hover:shadow-[0_0_12px_rgba(59,130,246,0.15)]

    active:border-[#1E40AF]
    active:shadow-[0_0_12px_rgba(59,130,246,0.15)]
  "
        >
          {/* Heading */}
          <h2 className="text-white text-lg md:text-xl font-semibold mb-5">
            Tech Stack I Work With
          </h2>

          {/* Skills Grid */}
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-12 gap-3">
            {techStack.map((item, index) => (
              <div
                key={index}
                className="
                  group
                  bg-[#091428]
                  border border-[#12213D]
                  rounded-xl

                  flex
                  flex-col
                  items-center
                  justify-center

                  h-[90px]
                  md:h-[95px]

                  transition-all
                  duration-300

                  hover:border-[#1E4ED8]
                  hover:shadow-[0_0_15px_rgba(59,130,246,0.25)]
                  hover:-translate-y-1

                  active:border-[#1E4ED8]
                  active:shadow-[0_0_15px_rgba(59,130,246,0.25)]
                  active:scale-95

                  cursor-pointer
                "
              >
                <div
                  className="
                    text-4xl
                    mb-2
                    transition-all
                    duration-300
                    group-hover:scale-110
                    group-active:scale-110
                  "
                >
                  {item.icon}
                </div>

                <p className="text-[10px] md:text-xs text-gray-300 text-center px-1">
                  {item.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
