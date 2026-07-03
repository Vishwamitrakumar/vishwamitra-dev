import {
  FaPhoneAlt,
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaGlobe,
} from "react-icons/fa";


const AboutModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const skills = [
    "HTML",
    "CSS",
    "Tailwind CSS",
    "React.js",
    "Next.js",
    "TypeScript",
    "Node.js",
    "Express.js",
    "SQL",
    "MongoDB",
    "AWS (EC2, S3, IAM)",
    "Core Java",
    "JavaScript",
    "Git",
    "GitHub",
    "Postman",
    "OOP",
    "REST APIs",
    "DSA",
  ];

  const skill = [
    {
      title: "Frontend",
      value: "HTML, CSS, Tailwind CSS, React.js, Next.js, TypeScript",
    },
    {
      title: "Backend",
      value: "Node.js, Express.js",
    },
    {
      title: "Database",
      value: "SQL, MongoDB",
    },
    {
      title: "Cloud",
      value: "AWS (EC2, S3, IAM)",
    },
    {
      title: "Languages",
      value: "Core Java, JavaScript",
    },
    {
      title: "Tools",
      value: "Git, GitHub, Postman",
    },
    {
      title: "Concepts",
      value: "OOP, REST APIs, Data Structures & Algorithms",
    },
  ];

  const experience = {
    role: "Full Stack Developer",
    company: "CnEL India Pvt Ltd.",
    duration: "Jul 2025 – Present",
    location: "Jaipur, Rajasthan",

    projects: [
      {
        name: "qyresearch.in",
        tech: "(Next.js)",
        description:
          "Working as part of the development team handling bug fixes, performance improvements, and new feature builds on this reports/analytics platform.",

        points: [
          "Diagnosed and resolved key performance issues, improving page load speed and overall platform responsiveness.",
          "Designed and built a new checkout page end-to-end, handling pricing display and user flow.",
          "Identified and fixed a critical currency conversion bug: prices were being converted USD → INR (via database) → back to USD before being shown, causing incorrect values; corrected the logic to display USD prices directly, improving pricing accuracy across the platform.",
          "Implemented condition-based tab navigation: clicking a category tab dynamically loads the relevant files and details, and category-specific buttons route users directly to the corresponding category page.",
          "Currently leading a complete UI/UX redesign of the qyresearch.in platform, reworking the interface across pages.",
        ],
      },

      {
        name: "demoauraplus.com",
        tech: "(cloud-based platform, React.js)",
        description:
          "Building multiple pages using reusable React components to ensure UI consistency, faster development, and easier maintenance; project currently in progress.",

        points: [
          "Collaborating with cross-functional teams (design, backend, QA) to ship production-ready features and resolve multiple production bugs.",
        ],
      },
    ],
  };

  const education = [
    {
      institute: "Poornima College of Engineering",
      degree:
        "Bachelor of Technology, Computer Science (AI) — Jaipur, Rajasthan | CGPA: 7",
      duration: "2021 – 2025",
    },
    {
      institute: "BHSIEUP",
      degree:
        "12th Grade — Prayagraj, Uttar Pradesh | Percentage: 67.2%",
      duration: "2019 – 2021",
    },
    {
      institute: "BSEB",
      degree:
        "10th Grade — Patna, Bihar | Percentage: 71.2%",
      duration: "2018 – 2019",
    },
  ];

  const achievements = [
    "Solved 100+ problems of DSA on LeetCode platform",
  ];

  const cardGlow =
    "border border-blue-500/30 hover:border-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.35)] hover:shadow-[0_0_20px_rgba(59,130,246,0.35)] active:shadow-[0_0_20px_rgba(59,130,246,0.35)] transition-all duration-300";

  return (
    <div
      className="
        fixed inset-0 z-50
        bg-black/70
        backdrop-blur-sm
        flex items-center justify-center
        p-2 sm:p-4
      "
    >
      <div
        className="
          relative
          w-full
          max-w-4xl
          max-h-[90vh]
          overflow-y-auto
          bg-[#08111f]
          border border-[#1a2640]
          rounded-2xl sm:rounded-3xl
          p-4 sm:p-6 md:p-10
          custom-scrollbar
        "
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="
            absolute
            top-3 right-3 sm:top-4 sm:right-4
            text-2xl sm:text-3xl
            text-gray-400
            hover:text-white
            transition
          "
        >
          ×
        </button>

        {/* Heading */}
        <p className="text-purple-400 uppercase text-xs sm:text-sm font-semibold tracking-wider mb-2 sm:mb-3">
          About Me
        </p>

        <div className="flex justify-center items-center">
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-white mb-3 sm:mb-4">
            Vishwamitra Kumar Singh
          </h2>
        </div>

        {/* Contact */}
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs sm:text-sm text-gray-300 mb-4">
          <div className="flex items-center gap-2">
            <FaPhoneAlt className="text-red-500 text-sm" />
            <span>+91 7281828802</span>
          </div>

          <div className="flex items-center gap-2">
            <FaEnvelope className="text-gray-400 text-sm" />
            <span>kumarvishwamitra14@gmail.com</span>
          </div>

          <a
            href="https://github.com/Vishwamitrakumar"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-400 hover:text-blue-300 transition"
          >
            <FaGithub className="text-base" />
            <span>Github</span>
          </a>

          <a
            href="https://www.linkedin.com/in/vishwamitra-kumar-singh/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-400 hover:text-blue-300 transition"
          >
            <FaLinkedin className="text-base" />
            <span>LinkedIn</span>
          </a>

        </div>

        {/* Objective */}
        <p className="text-gray-300 leading-7 sm:leading-8 text-sm md:text-base">
          <span className="text-blue-400 font-bold text-justify">Full Stack Developer</span>{" "}
          Full Stack Developer with 1 year of professional experience in developing and maintaining scalable web applications using
          React.js, Next.js, Node.js, Express.js, SQL. Experienced in building responsive user interfaces, developing REST APIs,
          fixing production bugs, optimizing application performance, and implementing reusable components. Strong foundation in
          JavaScript, TypeScript, HTML, CSS, Tailwind CSS, Object-Oriented Programming (OOP), and Data Structures &
          Algorithms in Java. Passionate about writing clean, maintainable code and delivering high-quality software solutions.
        </p>



        <section className="mt-6">
          {/* Heading */}
          <h2 className="text-lg font-bold uppercase border-b-2 border-gray-600 pb-1 text-white">
            Skills
          </h2>

          {/* Skills List */}
          <ul className="mt-3 space-y-1 pl-5 list-disc text-sm text-white">
            {skill.map((skill) => (
              <li key={skill.title}>
                <span className="font-bold text-white">{skill.title}:</span>{" "}
                <span className="text-gray-300">{skill.value}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-6 text-white">
          <h2 className="text-lg font-bold uppercase border-b border-gray-500 pb-1">
            Experience
          </h2>

          <div className="mt-4">
            {/* Company */}
            <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-2">
              <h3 className="text-lg font-bold text-white">
                {experience.role} — {experience.company}
              </h3>

              <p className="text-sm italic text-gray-300 md:text-right">
                {experience.duration} {experience.location}
              </p>
            </div>

            {/* Projects */}
            <div className="mt-3 space-y-6">
              {experience.projects.map((project, index) => (
                <div key={index}>
                  <div className="flex items-start gap-2 text-justify">
                    <span className="text-sm mt-1 text-white">❖</span>

                    <p className="text-sm leading-6 text-white text-justify">
                      <span className="font-bold">{project.name}</span>{" "}
                      <span>{project.tech}</span> — {project.description}
                    </p>
                  </div>

                  <ul className="mt-2 ml-8 list-disc space-y-2 text-sm leading-6 text-white  text-justify">
                    {project.points.map((point, i) => (
                      <li key={i}>{point}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>


        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mt-6 sm:mt-8">
          <div className="bg-[#0d172b] rounded-xl p-3 sm:p-4 text-center border border-blue-500/30">
            <h3 className="text-purple-400 text-xl sm:text-2xl font-bold">
              2+
            </h3>
            <p className="text-gray-300 text-xs sm:text-sm">Live Projects</p>
          </div>

          <div className="bg-[#0d172b] rounded-xl p-3 sm:p-4 text-center border border-blue-500/30">
            <h3 className="text-purple-400 text-xl sm:text-2xl font-bold">
              1+
            </h3>
            <p className="text-gray-300 text-xs sm:text-sm">
              Years Experience
            </p>
          </div>

          <div className="bg-[#0d172b] rounded-xl p-3 sm:p-4 text-center border border-blue-500/30">
            <h3 className="text-purple-400 text-xl sm:text-2xl font-bold">
              100+
            </h3>
            <p className="text-gray-300 text-xs sm:text-sm">DSA Problems</p>
          </div>

          <div className="bg-[#0d172b] rounded-xl p-3 sm:p-4 text-center border border-blue-500/30">
            <h3 className="text-purple-400 text-xl sm:text-2xl font-bold">
              MERN
            </h3>
            <p className="text-gray-300 text-xs sm:text-sm">
              Stack Developer
            </p>
          </div>
        </div>

        <section className="mt-6 text-white">
          {/* Education */}
          <h2 className="text-lg font-bold uppercase border-b border-gray-500 pb-1">
            Education
          </h2>

          <div className="mt-4 space-y-5">
            {education.map((item, index) => (
              <div
                key={index}
                className="flex flex-col md:flex-row md:justify-between md:items-start gap-1"
              >
                <div className="flex-1">
                  <h3 className="text-lg font-bold">
                    {item.institute}
                  </h3>

                  <p className="text-gray-300 italic text-sm md:text-base">
                    {item.degree}
                  </p>
                </div>

                <p className="text-gray-400 italic text-sm md:text-base whitespace-nowrap md:ml-6">
                  {item.duration}
                </p>
              </div>
            ))}
          </div>

          {/* Achievement */}
          <h2 className="mt-6 text-lg font-bold uppercase border-b border-gray-500 pb-1">
            Achievement
          </h2>

          <ul className="mt-3 list-disc ml-7 space-y-2 text-sm md:text-base text-white">
            {achievements.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </section>


      </div>
    </div>
  );
};

export default AboutModal;
