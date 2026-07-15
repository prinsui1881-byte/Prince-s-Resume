import { Mail, Phone, MapPin } from "lucide-react";

export default function Hero({ onNavigate }) {
  return (
    <section className="max-w-5xl mx-auto px-6 md:px-12 py-20 md:py-28 flex flex-col md:flex-row items-center gap-12">
      <div >
        <img src="/profile.jpg"
          alt="Profile"
          className="w-70 h-70 md:w-70 md:h-70 rounded-full object-cover border-4 border-white/20 shadow-lg shadow-black/30"
        />
      </div>

      <div className="flex flex-col gap-4 text-center md:text-left">
        <span className="text-xs font-semibold tracking-widest text-amber-400 uppercase">
          Hello, I'm
        </span>

        <h1 className="text-3xl md:text-4xl font-bold text-white leading-tight">
          Princeraj Rajkumar Nadar
        </h1>

        <p className="text-base text-gray-300">
         Frontend Web Developer
        </p>

        <p className="text-sm text-gray-400 leading-relaxed max-w-xl">
          Computer Engineering graduate with a strong foundation in Frontend Development and a passion for building responsive, user-friendly web applications. Proficient in HTML, CSS, JavaScript, React.js, and Tailwind CSS, with experience creating modern, reusable UI components and responsive websites. Eager to contribute to innovative projects while continuously learning and improving frontend development skills
        </p>

        <div className="flex flex-wrap items-center gap-4 justify-center md:justify-start text-xs text-gray-400 pt-1">
          <span className="flex items-center gap-1.5">
            <Mail size={14} className="text-violet-400" /> nadarprinceraj093@gmail.com
          </span>
          <span className="flex items-center gap-1.5">
            <Phone size={14} className="text-rose-400" /> +91 7021310458
          </span>
          <span className="flex items-center gap-1.5">
            <MapPin size={14} className="text-amber-400" /> Mumbai
          </span>
        </div>

        <div className="flex items-center gap-4 justify-center md:justify-start pt-3">
          <button
            onClick={() => onNavigate("work")}
            className="bg-gradient-to-r from-amber-400 to-amber-500 text-[#241442] text-xs font-bold tracking-widest px-6 py-3 rounded-md hover:from-amber-300 hover:to-amber-400 transition-all shadow-md shadow-amber-900/30"
          >
            VIEW MY WORK
          </button>
          <button
            onClick={() => onNavigate("contact")}
            className="border border-white/20 text-white text-xs font-semibold tracking-widest px-6 py-3 rounded-md hover:border-amber-400 hover:text-amber-400 transition-colors"
          >
            CONTACT ME
          </button>
        </div>
      </div>
    </section>
  );
}