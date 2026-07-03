import {
  User,
  Code2,
  Database,
  Wrench,
  ShieldCheck,
  CircleCheck,
} from "lucide-react";
import AboutModal from "./AboutModal";
import { useState } from "react";

const services = [
  {
    title: "Web Development",
    desc: "Modern websites and web applications.",
    icon: Code2,
    border: "border-blue-500/30",
    hover: "hover:border-blue-500 active:border-blue-500",
    iconColor: "text-blue-400",
    shadow: "shadow-[0_0_25px_rgba(59,130,246,0.15)]",
  },
  {
    title: "API Development",
    desc: "RESTful APIs with authentication and integration.",
    icon: Wrench,
    border: "border-purple-500/30",
    hover: "hover:border-purple-500 active:border-purple-500",
    iconColor: "text-purple-400",
    shadow: "shadow-[0_0_25px_rgba(168,85,247,0.15)]",
  },
  {
    title: "Database Design",
    desc: "Efficient and scalable database structures.",
    icon: Database,
    border: "border-cyan-500/30",
    hover: "hover:border-cyan-500 active:border-cyan-500",
    iconColor: "text-cyan-400",
    shadow: "shadow-[0_0_25px_rgba(6,182,212,0.15)]",
  },
  {
    title: "Problem Solving",
    desc: "Solving real-world challenges with optimized solutions.",
    icon: ShieldCheck,
    border: "border-pink-500/30",
    hover: "hover:border-pink-500 active:border-pink-500",
    iconColor: "text-pink-400",
    shadow: "shadow-[0_0_25px_rgba(236,72,153,0.15)]",
  },
];

export default function AboutSection() {
  const [showModal, setShowModal] = useState(false);

  return (
    <section className="bg-[#040816] py-12 px-4 md:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="bg-[#08111f] border border-[#1a2640] rounded-3xl p-6 md:p-8 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr_1.2fr] gap-8">

            {/* Left Section */}
            <div className="space-y-5 w-full">
              <p className="text-purple-400 text-xs font-semibold uppercase tracking-widest">
                ABOUT ME
              </p>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-white w-full">
                Building digital experiences that make an{" "}
                <span className="text-purple-500">impact.</span>
              </h2>

              <button
                onClick={() => setShowModal(true)}
                className="w-full sm:w-fit inline-flex items-center justify-center gap-2 bg-[#101c35] border border-[#243554] hover:bg-[#152544] active:bg-[#152544] px-5 py-3 rounded-xl text-white transition-all duration-300"
              >
                <User size={18} />
                More About Me
              </button>
            </div>

            {/* Middle Section */}
            <div className="space-y-5 lg:pr-8">
              <p className="text-gray-300 leading-7 text-justify">
                I'm a Full Stack Developer who loves building end-to-end web
                applications. I enjoy turning ideas into real products and
                continuously learning new technologies.
              </p>

              <div className="space-y-4">
                <div className="flex items-center gap-3 text-gray-300">
                  <CircleCheck
                    size={18}
                    className="text-purple-500 flex-shrink-0"
                  />
                  Clean & Efficient Code
                </div>

                <div className="flex items-center gap-3 text-gray-300">
                  <ShieldCheck
                    size={18}
                    className="text-purple-500 flex-shrink-0"
                  />
                  Scalable & Secure Applications
                </div>

                <div className="flex items-center gap-3 text-gray-300">
                  <CircleCheck
                    size={18}
                    className="text-purple-500 flex-shrink-0"
                  />
                  Great User Experience
                </div>
              </div>
            </div>

            {/* Right Section */}
            <div className="relative lg:pl-8">

              {/* Vertical Divider */}
              <div className="hidden lg:block absolute left-0 top-0 bottom-0 w-px bg-[#22304d]" />

              <h3 className="text-purple-400 text-sm font-semibold uppercase tracking-widest mb-5">
                WHAT I DO
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {services.map((service, index) => {
                  const Icon = service.icon;

                  return (
                    <div
                      key={index}
                      className={`
                        group
                        bg-[#0d172b]
                        border
                        ${service.border}
                        ${service.hover}
                        ${service.shadow}
                        rounded-2xl
                        p-5
                        transition-all
                        duration-300
                        hover:-translate-y-1
                        active:scale-[0.98]
                        cursor-pointer
                      `}
                    >
                      <Icon
                        size={28}
                        className={`
                          ${service.iconColor}
                          mb-3
                          transition-all
                          duration-300
                          group-hover:scale-110
                          group-active:scale-110
                        `}
                      />

                      <h4 className="text-white font-semibold mb-2">
                        {service.title}
                      </h4>

                      <p className="text-sm text-gray-400 leading-6">
                        {service.desc}
                      </p>
                    </div>
                  );
                })}
              </div>

            </div>
          </div>
        </div>
      </div>
      <AboutModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
      />
    </section>
  );
}