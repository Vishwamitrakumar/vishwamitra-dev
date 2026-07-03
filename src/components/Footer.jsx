import { ArrowUp } from "lucide-react";

export default function Footer() {
    return (
        <footer
            className="
        w-full
        mt-6
        p-4
        border-t border-[#12213D]
      "
        >
            <div
                className="
          flex
          flex-col
          sm:flex-row
          items-center
          justify-between
          gap-4

          text-xs
          text-gray-400
        "
            >
                {/* Left Side */}
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10">
                        <svg
                            width="40"
                            height="35"
                            viewBox="0 0 100 100"
                            fill="none"
                            className="draw-logo"
                        >
                            <path
                                d="M15 20 L50 85 L85 20"
                                stroke="url(#gradient)"
                                strokeWidth="10"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />

                            <defs>
                                <linearGradient id="gradient">
                                    <stop offset="0%" stopColor="#3b82f6" />
                                    <stop offset="50%" stopColor="#8b5cf6" />
                                    <stop offset="100%" stopColor="#a855f7" />
                                </linearGradient>
                            </defs>
                        </svg>
                    </div>

                    <p className="text-center sm:text-left">
                        © 2026 Vishwamitra Kumar Singh.
                        All rights reserved.
                    </p>
                </div>

                <div className="flex items-center gap-6">
                    <p className="text-gray-400 text-xs">
                        Made with ❤️ and lots of ☕
                    </p>

                    <button
                        className="
        h-10
        w-10
        rounded-lg
        bg-[#091428]
        border border-[#12213D]

        flex
        items-center
        justify-center

        cursor-pointer

        hover:border-purple-500
        hover:-translate-y-1

        active:border-purple-500
        active:scale-95

        transition-all
        duration-300
      "
                        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                    >
                        <ArrowUp
                            size={16}
                            className="text-purple-400"
                        />
                    </button>
                </div>
            </div>
        </footer>
    );
}