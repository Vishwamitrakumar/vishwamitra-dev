import { useState } from "react";
import profile from "../assets/profile.png";
import {
    FaGithub,
    FaLinkedinIn,
    FaXTwitter,
    FaEnvelope,
} from "react-icons/fa6";
import { TypeAnimation } from "react-type-animation";
import resume from "../assets/VISHWAMITRA_SINGH_RESUME.pdf";

const HeaderSection = () => {


    const [showAlert, setShowAlert] = useState(false);

    const handleDownload = () => {
        setShowAlert(true);

        setTimeout(() => {
            setShowAlert(false);
        }, 3000);
    };

    return (
        <section className="min-h-screen bg-[#040816] text-white overflow-hidden relative">

            {/* Background Glow */}
            <div className="absolute top-20 right-40 w-72 h-72 bg-violet-600/20 blur-[120px] rounded-full"></div>
            <div className="absolute bottom-20 left-20 w-72 h-72 bg-blue-600/20 blur-[120px] rounded-full"></div>

            <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-24">

                <div className="grid lg:grid-cols-2 gap-16 items-center">

                    {/* LEFT CONTENT */}
                    <div>

                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0c1124] border border-slate-800">
                            <div className="relative flex items-center justify-center">
                                <span className="absolute w-3 h-3 bg-green-500 rounded-full animate-ping"></span>
                                <span className="relative w-2 h-2 bg-green-500 rounded-full"></span>
                            </div>
                            <span className="text-sm">Full Stack Developer</span>
                        </div>
                        <h1
                            className="
    mt-8
    text-center lg:text-left
    text-2xl
    sm:text-5xl
    md:text-6xl
    lg:text-[3.3rem]
    xl:text-[4rem]
    font-bold
    leading-tight
  "
                        >
                            Hi, I'm
                            <br />

                            {/* Mobile */}
                            <span className="lg:hidden bg-gradient-to-r from-blue-500 via-violet-500 to-purple-400 bg-clip-text text-transparent">
                                <TypeAnimation
                                    sequence={["Vishwamitra Kumar Singh"]}
                                    speed={280}
                                    repeat={0}
                                />

                            </span>

                            {/* Desktop */}
                            <span className="hidden lg:block">
                                <span className="bg-gradient-to-r from-blue-500 via-violet-500 to-purple-400 bg-clip-text text-transparent">
                                    <TypeAnimation
                                        sequence={["Vishwamitra Kumar Singh"]}
                                        speed={280}
                                        repeat={0}
                                    />
                                </span>


                            </span>
                        </h1>

                        {/* MOBILE IMAGE */}
                        <div className="block lg:hidden mt-10">
                            <div className="flex justify-center">
                                <img
                                    src={profile}
                                    alt="profile"
                                    className="w-[90%] max-w-[380px] object-contain"
                                />
                            </div>
                        </div>

                        <h2 className="mt-8 text-2xl md:text-3xl font-semibold text-gray-200">
                            Full Stack Developer
                        </h2>

                        <p className="mt-6 text-gray-400 max-w-lg leading-8 text-justify">
                            I'm a Full Stack Developer with over a year of hands-on experience designing and developing scalable web applications. I specialize in building responsive, user-friendly interfaces with React.js and Next.js, while architecting secure and efficient backend systems using Node.js and Express.js. With strong database skills in SQL, combined with TypeScript for type-safe development, I focus on writing clean, maintainable code that powers high-performance applications from end to end.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 mt-10 w-full">
                            <button
                                onClick={() => {

                                    document
                                        .getElementById("projects")
                                        ?.scrollIntoView({ behavior: "smooth" });
                                }}
                                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 hover:scale-105 transition cursor-pointer"
                            >
                                View My Work →
                            </button>

                            {showAlert && (
                                <div className="fixed top-5 right-5 z-50 rounded-lg bg-green-300 px-5 py-3 text-black shadow-xl animate-bounce">
                                    ✅ Resume download started!
                                </div>
                            )}

                            {/* Download Button */}
                            <a
                                href={resume}
                                download
                                onClick={handleDownload}
                                className="w-full sm:w-auto px-8 py-4 rounded-xl border border-slate-700 bg-[#0a1022] hover:border-violet-500 transition text-center"
                            >
                                Download Resume ↓
                            </a>
                        </div>


                        <div className="flex w-full items-center justify-between mt-8 sm:justify-start sm:gap-4">

                            <a
                                href="https://github.com/Vishwamitrakumar"
                                target="_blank"
                                rel="noreferrer"
                                className="w-14 h-14 flex items-center justify-center rounded-xl border border-[#1a2240] bg-[#070d1c] hover:border-violet-500 hover:-translate-y-1 transition-all duration-300"
                            >
                                <FaGithub size={22} className="text-white" />
                            </a>

                            <a
                                href="https://www.linkedin.com/in/vishwamitra-kumar-singh"
                                target="_blank"
                                rel="noreferrer"
                                className="w-14 h-14 flex items-center justify-center rounded-xl border border-[#1a2240] bg-[#070d1c] hover:border-violet-500 hover:-translate-y-1 transition-all duration-300"
                            >
                                <FaLinkedinIn size={22} className="text-white" />
                            </a>

                            <a
                                href="https://x.com/yourusername"
                                target="_blank"
                                rel="noreferrer"
                                className="w-14 h-14 flex items-center justify-center rounded-xl border border-[#1a2240] bg-[#070d1c] hover:border-violet-500 hover:-translate-y-1 transition-all duration-300"
                            >
                                <FaXTwitter size={22} className="text-white" />
                            </a>

                            <a
                                href="mailto:kumarvishwamitra14@gmail.com"
                                className="w-14 h-14 flex items-center justify-center rounded-xl border border-[#1a2240] bg-[#070d1c] hover:border-violet-500 hover:-translate-y-1 transition-all duration-300"
                            >
                                <FaEnvelope size={22} className="text-white" />
                            </a>

                        </div>
                    </div>

                    {/* DESKTOP IMAGE */}
                    <div className="hidden lg:flex justify-center">

                        <img
                            src={profile}
                            alt="profile"
                            className="
                w-full
                max-w-[500px]
                xl:max-w-[550px]
                object-contain
              "
                        />

                    </div>

                </div>

            </div>
        </section>
    );
};

export default HeaderSection;

