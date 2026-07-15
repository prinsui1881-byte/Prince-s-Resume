import { HelpCircle, Brain, Gamepad2, Target } from "lucide-react";

const skills = [
  "Python", "Java", "JavaScript", "HTML", "CSS", "Tailwind CSS", "React.js",
  "SQL", "MongoDB", "Pandas", "NumPy", "Excel", "Power BI", "Tableau",
  "Problem Solving", "Team Collaboration",
];

const tagColors = [
  "bg-violet-500/10 text-violet-300 border border-violet-400/20",
  "bg-rose-500/10 text-rose-300 border border-rose-400/20",
  "bg-amber-500/10 text-amber-300 border border-amber-400/20",
  "bg-emerald-500/10 text-emerald-300 border border-emerald-400/20",
  "bg-sky-500/10 text-sky-300 border border-sky-400/20",
  "bg-fuchsia-500/10 text-fuchsia-300 border border-fuchsia-400/20",
];

const projects = [
  {
    icon: HelpCircle,
    accent: "from-violet-500 to-violet-400",
    title: "Quiz Application (Flutter)",
    excerpt:
      "A real-time quiz application with dynamic score calculation, using instant feedback to reduce wait time between questions.",
  },
  {
    icon: Brain,
    accent: "from-rose-500 to-rose-400",
    title: "Early Detection of Alzheimer's",
    excerpt:
      "A healthcare web app built with HTML, JavaScript, and Firebase, featuring a responsive UI with backend integration.",
  },
  {
    icon: Gamepad2,
    accent: "from-amber-500 to-amber-400",
    title: "Monkey Game",
    excerpt:
      "An interactive browser-based game built with JavaScript, implementing collision detection, animations, and DOM manipulation.",
  },
  {
    icon: Target,
    accent: "from-emerald-500 to-emerald-400",
    title: "Angry Birds Game",
    excerpt:
      "A physics-based game with trajectory calculations and collision logic, built to improve gameplay realism.",
  },
];

export default function SkillsProjectsPage() {
  return (
    <section className="max-w-5xl mx-auto px-6 md:px-12 py-16">
      <h1 className="text-2xl font-bold text-white mb-2">Skills & Projects</h1>
      <p className="text-sm text-gray-400 mb-10">
        Tools I work with, and things I've built.
      </p>

      <div className="flex flex-wrap gap-3 mb-14">
        {skills.map((skill, i) => (
          <span
            key={skill}
            className={`text-xs font-medium px-4 py-2 rounded-full ${tagColors[i % tagColors.length]}`}
          >
            {skill}
          </span>
        ))}
      </div>

      <h2 className="text-lg font-semibold text-white mb-6">Featured Projects</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((project, i) => {
          const Icon = project.icon;
          return (
            <article
              key={i}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl overflow-hidden hover:bg-white/10 transition-colors"
            >
              <div className={`h-1.5 w-full bg-gradient-to-r ${project.accent}`} />
              <div className="p-6">
                <div className={`w-11 h-11 rounded-lg bg-gradient-to-br ${project.accent} flex items-center justify-center text-white mb-4`}>
                  <Icon size={20} />
                </div>
                <h3 className="text-base font-semibold text-white mb-2">
                  {project.title}
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed">
                  {project.excerpt}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}