import { X, ArrowUpRight } from "lucide-react";

const AllProjectsModal = ({ open, onClose, projects }) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[9999] bg-black/70 backdrop-blur-sm">
      <div className="h-full overflow-y-auto bg-[#040816]">
        {/* Header */}
        <div className="sticky top-0 z-20 flex items-center justify-between px-5 py-4 bg-[#050B1D] border-b border-[#12213D]">
          <h2 className="text-white text-2xl md:text-3xl font-bold">
            All Projects
          </h2>

          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full flex items-center justify-center text-white hover:bg-violet-500/20 hover:text-violet-400 transition"
          >
            <X size={24} />
          </button>
        </div>

        {/* Projects */}
        <div
          className="
            max-w-7xl
            mx-auto
            p-5
            grid
            grid-cols-1
            sm:grid-cols-2
            lg:grid-cols-3
            xl:grid-cols-4
            gap-6
          "
        >
          {projects.map((project) => (
            <div
              key={project.id}
              className="
                bg-[#091428]
                rounded-2xl
                overflow-hidden
                border
                border-[#12213D]
                hover:border-violet-500
                hover:-translate-y-1
                transition-all
                duration-300
                flex
                flex-col
              "
            >
              {/* Image */}
              <div className="overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="
                    w-full
                    h-52
                    sm:h-48
                    lg:h-44
                    xl:h-48
                    object-cover
                    transition-transform
                    duration-500
                    hover:scale-105
                  "
                />
              </div>

              {/* Content */}
              <div className="p-5 flex flex-col flex-1">
                <span
                  className="
                    w-fit
                    px-3
                    py-1
                    rounded-full
                    bg-violet-500/20
                    border
                    border-violet-500/30
                    text-violet-300
                    text-xs
                  "
                >
                  {project.category}
                </span>

                <h3 className="mt-4 text-white text-xl font-semibold">
                  {project.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-400 flex-1">
                  {project.description}
                </p>

                <a
                  href={project.demoLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    mt-5
                    inline-flex
                    items-center
                    gap-2
                    text-violet-400
                    hover:text-violet-300
                    font-medium
                    transition
                  "
                >
                  Live Demo
                  <ArrowUpRight size={18} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AllProjectsModal;