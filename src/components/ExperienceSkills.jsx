
const achievements = [
  {
    value: "3+",
    title: "Projects Completed",
  },
  {
    value: "1+",
    title: "Years of Experience",
  },
  {
    value: "5+",
    title: "Technologies Mastered",
  },
  {
    value: "100%",
    title: "Client Satisfaction",
  },
];

const timeline = [
  {
    year: "Jul 2025 - Present",
    title: "Full Stack Developer, CnEL India Pvt. Ltd.",
    project: "qyresearch.in",
    desc: "Working as a Full Stack Developer on a large-scale Next.js reports and analytics platform, resolving performance bottlenecks, fixing critical production issues, developing new features, building responsive UI components, implementing dynamic routing, optimizing frontend performance, and leading the platform's UI/UX redesign while collaborating with cross-functional teams."
  },

  {
    year: "2026 - Present",

    project: "demoauraplus.com",
    desc: "Developing a cloud-based platform using React.js by building reusable, scalable UI components to ensure design consistency, faster development, and easier maintenance. Collaborating with design, backend, and QA teams to deliver production-ready features, resolve production issues, and enhance the overall user experience."
  },

  {
    year: "Jul 2024 - Aug 2024",
    title: "MERN Stack Developer Intern, Ice Hut Technologies Pvt. Ltd.",
    project: "Airbnb Clone",
    desc: "Completed a 45-day hands-on MERN Stack internship, developing a full-stack Airbnb Clone using React.js, Node.js, Express.js, and MongoDB. Built responsive user interfaces, implemented RESTful APIs, integrated MongoDB for data management, and gained practical experience with Postman, MongoDB Atlas, Git, and Vercel for API testing, cloud database management, version control, and application deployment."
  },

  {
    year: "Jul 2023 - Aug 2023",
    title: "Core Java Intern, Aryan Info Matrix Pvt. Ltd.",
    project: "Core Java Training",
    desc: "Completed a 30-day Core Java internship, gaining a strong foundation in Java programming and object-oriented programming (OOP) concepts, including classes, objects, inheritance, polymorphism, encapsulation, and abstraction."
  },

];

const skills = [
  { name: "JavaScript", value: 90 },
  { name: "TypeScript", value: 90 },
  { name: "Tailwind Css", value: 90 },
  { name: "React.js", value: 90 },
  { name: "Next.js", value: 90 },
  { name: "Node.js", value: 85 },
  { name: "Express.js", value: 85 },
  { name: "SQL", value: 80 },
  { name: "MongoDB", value: 80 },
  { name: "Git", value: 80 },
  { name: "Github", value: 80 },
];

export default function ExperienceSkills() {
  return (
    <section className="bg-[#040816]  px-4">
      <div className="max-w-7xl mx-auto">

        {/* Top Cards */}
        <div className="grid lg:grid-cols-2 gap-6">

          {/* Timeline */}
          <div
            className="
              bg-[#050B1D]
              border border-[#0A2147]
              rounded-3xl
              pt-6 pb-6 pl-6 md:pt-8 md:pb-8 md:pl-8

              hover:border-[#1E40AF]
              active:border-[#1E40AF]

              transition-all
              duration-300
            "
          >
            <h2 className="text-white text-2xl font-bold mb-8">
              Experience Timeline
            </h2>

            <div className="relative max-h-[350px] overflow-y-auto pr-2 custom-scrollba">
              <div className="absolute left-[11px] top-0 bottom-0 w-[2px] bg-[#1B2B47]" />

              {timeline.map((item, index) => (
                <div key={index} className="relative pl-12 pb-10">

                  {index !== timeline.length - 1 && (
                    <div className="absolute left-3 top-6 h-full w-[2px] bg-[#1B2B47]" />
                  )}

                  <div className="absolute left-0 top-1 w-6 h-6 rounded-full bg-purple-500 shadow-[0_0_15px_rgba(168,85,247,0.8)]" />

                  <p className="text-gray-400 text-sm mb-2">{item.year}</p>
                  <h3 className="text-white text-xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-gray-400 leading-7 text-justify">{item.project}</p>
                  <p className="text-gray-400 leading-7 text-justify">{item.desc}</p>

                </div>
              ))}
            </div>
          </div>

          {/* Skills */}
          <div
            className="
              bg-[#050B1D]
              border border-[#0A2147]
              rounded-3xl
              p-6 md:p-8

              hover:border-[#1E40AF]
              active:border-[#1E40AF]

              transition-all
              duration-300
            "
          >
            <h2 className="text-white text-2xl font-bold mb-8">
              My Skills
            </h2>

            <div className="space-y-5 max-h-[350px] overflow-y-auto pr-2 custom-scrollbar space-y-5">
              {skills.map((skill, index) => (
                <div key={index}>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-300">
                      {skill.name}
                    </span>

                    <span className="text-purple-400">
                      {skill.value}%
                    </span>
                  </div>

                  <div className="h-2 bg-[#091428] rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-purple-500"
                      style={{ width: `${skill.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Achievement Section */}
        <div
          className="
            mt-6
            bg-[#050B1D]
            border border-[#0A2147]
            rounded-3xl
            p-6
          "
        >
          <p className="text-purple-400 font-semibold uppercase mb-5">
            Achievements
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {achievements.map((item, index) => (
              <div
                key={index}
                className="
                  relative

                  bg-[#091428]
                  border border-[#12213D]
                  rounded-2xl

                  h-[140px]

                  flex
                  flex-col
                  justify-center
                  items-center
                  text-center

                  hover:border-purple-500
                  active:border-purple-500

                  hover:-translate-y-1
                  active:scale-95

                  transition-all
                  duration-300
                "
              >
                <h3 className="text-4xl font-bold text-purple-400">
                  {item.value}
                </h3>

                <p className="text-gray-300 mt-3">
                  {item.title}
                </p>

                {index !== achievements.length - 1 && (
                  <div className="hidden md:block absolute -right-2 top-1/2 -translate-y-1/2 h-16 w-px bg-[#1B2B47]" />
                )}
              </div>
            ))}
          </div>

          {/* Quote */}
          <div
            className="
              mt-6
              bg-[#091428]
              border border-[#12213D]
              rounded-2xl
              p-6

              flex
              flex-col
              md:flex-row
              justify-between
              items-center

              hover:border-purple-500
              active:border-purple-500

              transition-all
              duration-300
            "
          >
            <div className="flex gap-4">
              <span className="text-5xl text-white">❝</span>

              <p className="text-gray-300 leading-7">
                The only way to do great work is to love what you do.
                <br />
                I love turning ideas into digital products.
              </p>
            </div>

            <div
  className="
    mt-4 md:mt-0
    text-3xl md:text-4xl
    font-bold
    italic
    tracking-wide
    bg-gradient-to-r
    from-violet-400
    via-fuchsia-400
    to-purple-500
    bg-clip-text
    text-transparent
    drop-shadow-[0_0_12px_rgba(168,85,247,0.5)]
    select-none
    font-serif
  "
>
  Vishwamitra
</div>
          </div>
        </div>

      </div>
    </section>
  );
}
