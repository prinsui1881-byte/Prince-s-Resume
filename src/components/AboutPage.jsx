import { GraduationCap, Award } from "lucide-react";

const timeline = [
  {
    year: "Aug 2022 — May 2026",
    title: "Bachelor of Engineering, Computer Engineering",
    place: "Fr. Agnel Institute of Technology, Vashi",
    color: "text-violet-400",
  },
  {
    year: "May 2021",
    title: "Higher Secondary Certificate",
    place: "N.E.S. Ratnam College, Bhandup",
    color: "text-rose-400",
  },
];

const certifications = [
  { name: "WhiteHat Coding — Advanced Programming Certification", color: "bg-violet-500/10 text-violet-300 border border-violet-400/20" },
  { name: "Access Certification — Database Management", color: "bg-rose-500/10 text-rose-300 border border-rose-400/20" },
  { name: "Plasmid Certification — Web Development Specialization", color: "bg-amber-500/10 text-amber-300 border border-amber-400/20" },
  { name: "Ultimate Job-Ready AI-Powered Data Analytics Course", color: "bg-emerald-500/10 text-emerald-300 border border-emerald-400/20" },
];

export default function AboutPage() {
  return (
    <section className="max-w-5xl mx-auto px-6 md:px-12 py-16">
      <h1 className="text-2xl font-bold text-white mb-2">About Me</h1>
      <p className="text-sm text-gray-400 mb-10 max-w-xl">
        A bit about my background, education, and certifications.
      </p>

      <p className="text-sm text-gray-300 leading-relaxed max-w-2xl mb-14">
      Computer Engineering graduate with a strong foundation in Frontend Development and a passion for building responsive, user-friendly web applications. Proficient in HTML, CSS, JavaScript, React.js, and Tailwind CSS, with experience creating modern, reusable UI components and responsive websites. Eager to contribute to innovative projects while continuously learning and improving frontend development skills
      </p>

      <h2 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
        <GraduationCap size={20} className="text-amber-400" />
        Education
      </h2>
      <div className="flex flex-col gap-8 mb-14">
        {timeline.map((item, i) => (
          <div key={i} className="flex flex-col md:flex-row gap-2 md:gap-8">
            <span className={`text-xs font-semibold tracking-widest uppercase md:w-48 shrink-0 ${item.color}`}>
              {item.year}
            </span>
            <div>
              <h3 className="text-base font-semibold text-white">
                {item.title}
              </h3>
              <p className="text-sm text-gray-400 mt-1">{item.place}</p>
            </div>
          </div>
        ))}
      </div>

      <h2 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
        <Award size={20} className="text-amber-400" />
        Certifications
      </h2>
      <div className="flex flex-col gap-3">
        {certifications.map((cert, i) => (
          <div
            key={i}
            className={`text-sm font-medium px-4 py-3 rounded-lg ${cert.color}`}
          >
            {cert.name}
          </div>
        ))}
      </div>
    </section>
  );
}