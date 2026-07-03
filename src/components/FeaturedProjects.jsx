
import { useState } from "react";
import AllProjectsModal from "./AllProjectsModal";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import airbnb from "../assets/airbnb.jpg";
import qyresearch from "../assets/qyresearch.png";
import wheather from "../assets/wheather.png";
import Auraplus from "../assets/Auraplus.png";
import todolist from "../assets/todolist.png";

const projects = [

  {
    id: 1,
    title: "Market Reports ",
    category: "Next.js",
    image: qyresearch,
    description:
      "Redesigned the entire platform using Next.js, improving UI/UX and performance.",
    demoLink: "https://www.qyresearch.in/",
  },

  {
    id: 2,
    title: "Aura Plus",
    category: "Next.js", // double check — hash routing (#/login) suggests this might be plain React/Vite, not Next.js
    image: Auraplus,
    description:
      "A cloud-based web application built with React.js, featuring secure authentication and a scalable, cloud-hosted architecture.",
    demoLink: "https://demoauraplus.com/#/login",
  },

  {
    id: 3,
    title: "Airbnb Clone",
    category: "MERN Stack",
    image: airbnb,
    description:
      "A full-featured Airbnb clone with listings, reviews, authentication and arthorization,.",
    demoLink: "https://airbnb-website-clone-git-main-vishwamitra-kumar-singhs-projects.vercel.app/listings",
  },

  {
    id: 4,
    title: "Weather App",
    category: "React.js",
    image: wheather,
    description:
      "Real-time weather application with location search and forecast data with images.",
    demoLink: "https://weather-wave-app.vercel.app/",
  },
  {
    id: 5,
    title: "To-Do List",
    category: "React.js",
    image: todolist,
    description:
      "Task management application with CRUD functionality and categories.",
    demoLink: "#",
  },

];

export default function FeaturedProjects() {
  const [showProjects, setShowProjects] = useState(false);

  return (
    <section className="bg-[#040816] py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div
          className="
            bg-[#050B1D]
            border border-[#0A2147]
            rounded-[24px]
            p-5 md:p-6
            shadow-[0_0_12px_rgba(0,60,180,0.08)]
          "
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-white text-2xl font-bold">
              Featured Projects
            </h2>

            <button
              onClick={() => setShowProjects(true)}
              className="
    hidden
    md:flex
    items-center
    gap-2
    px-4
    py-2
    rounded-xl
    bg-[#091428]
    border
    border-[#12213D]
    text-white
    hover:border-violet-500
    transition-all
    cursor-pointer
  "
            >
              View All Projects
              <ChevronRight size={18} />
            </button>
          </div>

          {/* Slider */}
          <div className="relative">
            {/* Left Arrow */}
            <button
              className="
                custom-prev
                absolute
                left-[-20px]
                top-1/2
                -translate-y-1/2
                z-20

                h-11
                w-11

                rounded-full
                bg-purple-500/10
                border border-purple-500/20
                backdrop-blur-md

                flex
                items-center
                justify-center
              "
            >
              <ChevronLeft size={18} className="text-purple-400" />
            </button>

            {/* Right Arrow */}
            <button
              className="
                custom-next
                absolute
                right-[-20px]
                top-1/2
                -translate-y-1/2
                z-20

                h-11
                w-11

                rounded-full
                bg-purple-500/10
                border border-purple-500/20
                backdrop-blur-md

                flex
                items-center
                justify-center
              "
            >
              <ChevronRight size={18} className="text-purple-400" />
            </button>

            <Swiper
              modules={[Navigation, Pagination]}
              navigation={{
                prevEl: ".custom-prev",
                nextEl: ".custom-next",
              }}
              pagination={{
                clickable: true,
              }}
              spaceBetween={20}
              breakpoints={{
                0: {
                  slidesPerView: 1,
                },
                640: {
                  slidesPerView: 2,
                },
                1024: {
                  slidesPerView: 4,
                },
              }}
            >
              {projects.map((project) => (
                <SwiperSlide key={project.id}>
                  <div
                    className="
                      bg-[#091428]
                      border border-[#12213D]
                      rounded-2xl
                      overflow-hidden

                      transition-all
                      duration-300

                      hover:border-[#1E40AF]
                      hover:-translate-y-1
                    "
                  >
                    {/* Image */}
                    <div className="relative h-44 overflow-hidden">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="
                          w-full
                          h-full
                          object-cover
                          transition-transform
                          duration-500
                          hover:scale-105
                        "
                      />

                      <span
                        className="
                          absolute
                          bottom-3
                          left-3

                          px-3
                          py-1

                          rounded-full
                          text-xs

                          bg-purple-500/15
                          border border-purple-500/20
                          text-purple-300
                        "
                      >
                        {project.category}
                      </span>
                    </div>

                    {/* Content */}
                    <div className="p-5">
                      <h3 className="text-white text-xl font-semibold mb-3">
                        {project.title}
                      </h3>

                      <p className="text-gray-400 text-sm leading-6 mb-5 ">
                        {project.description}
                      </p>

                      <a
                        href={project.demoLink}
                        className="
                          inline-flex
                          items-center
                          gap-2

                          text-purple-400
                          hover:text-purple-300
                        "
                      >
                        Live Demo
                        <ArrowUpRight size={16} />
                      </a>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          {/* Mobile Button */}
          <div className="mt-6 md:hidden">
            <button
              onClick={() => setShowProjects(true)}
              className="
      w-full
      flex
      items-center
      justify-center
      gap-2
      px-4
      py-3
      rounded-xl
      bg-[#091428]
      border border-[#12213D]
      text-white
      hover:border-violet-500
      transition
      cursor-pointer
    "
            >
              View All Projects
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>


      <AllProjectsModal
        open={showProjects}
        onClose={() => setShowProjects(false)}
        projects={projects}
      />

    </section>
  );
}






