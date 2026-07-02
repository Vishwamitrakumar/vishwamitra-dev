export default function Loader() {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-[#06111d] overflow-hidden">
      {/* Background Glow */}
      <div className="absolute w-[500px] h-[500px] rounded-full bg-blue-500/10 blur-[150px]" />

      {/* Ripple Rings */}
      <div className="absolute w-24 h-24 rounded-full border border-blue-400/30 animate-ripple"></div>
      <div className="absolute w-24 h-24 rounded-full border border-blue-400/20 animate-ripple delay-300"></div>
      <div className="absolute w-24 h-24 rounded-full border border-blue-400/10 animate-ripple delay-700"></div>

      {/* Center Glow */}
      <div className="relative flex items-center justify-center">
        <div className="absolute w-20 h-20 rounded-full bg-blue-500/20 blur-2xl"></div>

        <div className="w-14 h-14 rounded-full border-2 border-blue-400 shadow-[0_0_20px_#3b82f6] flex items-center justify-center">
          <div className="w-6 h-6 rounded-full bg-blue-400 animate-pulse shadow-[0_0_15px_#3b82f6]"></div>
        </div>
      </div>
    </div>
  );
}