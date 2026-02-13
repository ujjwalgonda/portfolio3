import { useState } from "react";
import { FaExternalLinkAlt } from "react-icons/fa";

export default function Portfolio() {
  const [filter, setFilter] = useState("All");

  const projects = [
    {
      title: "E-Commerce Dashboard",
      category: "Web",
      image: "https://picsum.photos/600/400?1",
    },
    {
      title: "Mobile Banking App",
      category: "App",
      image: "https://picsum.photos/600/400?2",
    },
    {
      title: "Brand Identity Design",
      category: "Branding",
      image: "https://picsum.photos/600/400?3",
    },
    {
      title: "SaaS Landing Page",
      category: "Web",
      image: "https://picsum.photos/600/400?4",
    },
    {
      title: "Fitness Mobile App",
      category: "App",
      image: "https://picsum.photos/600/400?5",
    },
    {
      title: "Startup Logo Kit",
      category: "Branding",
      image: "https://picsum.photos/600/400?6",
    },
  ];

  const categories = ["All", "Web", "App", "Branding"];

  const filtered =
    filter === "All"
      ? projects
      : projects.filter((item) => item.category === filter);

  return (
    <div className="min-h-screen bg-white dark:bg-[#0c0c12] text-gray-800 dark:text-white pt-28 px-6">

      <div className="max-w-7xl mx-auto">

        {/* HERO */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold">
            My Portfolio
          </h2>
          <p className="mt-6 max-w-2xl mx-auto text-gray-600 dark:text-gray-400">
            A collection of selected projects showcasing design thinking,
            problem-solving and premium digital experiences.
          </p>
        </div>

        {/* FILTER BUTTONS */}
        <div className="flex justify-center gap-4 mb-16 flex-wrap">
          {categories.map((cat, i) => (
            <button
              key={i}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-full border transition ${
                filter === cat
                  ? "bg-black dark:bg-white text-white dark:text-black"
                  : "border-gray-300 dark:border-white/20"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* PROJECT GRID */}
        <div className="grid md:grid-cols-3 gap-8">

          {filtered.map((project, i) => (
            <div
              key={i}
              className="group relative rounded-2xl overflow-hidden bg-white/60 dark:bg-white/5 backdrop-blur-lg border border-gray-200 dark:border-white/10 shadow-lg"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-64 object-cover group-hover:scale-110 transition duration-500"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition flex flex-col justify-center items-center text-center p-6">
                <h3 className="text-xl font-semibold mb-2 text-white">
                  {project.title}
                </h3>
                <p className="text-sm text-gray-300 mb-4">
                  {project.category}
                </p>
                <button className="px-5 py-2 bg-white text-black rounded-full flex items-center gap-2 text-sm hover:scale-105 transition">
                  View Project <FaExternalLinkAlt size={12} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* CASE STUDY SECTION */}
        <div className="mt-32 grid md:grid-cols-2 gap-12 items-center">

          <div>
            <h3 className="text-3xl font-bold mb-6">
              Featured Case Study
            </h3>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              A complete redesign of a SaaS platform that improved user
              engagement by 45% and increased conversion rates by 32%.
              The project included UX research, wireframing, UI design,
              and front-end implementation.
            </p>

            <button className="mt-8 px-6 py-3 bg-black dark:bg-white text-white dark:text-black rounded-full hover:scale-105 transition">
              View Case Study →
            </button>
          </div>

          <div className="bg-white/60 dark:bg-white/5 backdrop-blur-lg border border-gray-200 dark:border-white/10 rounded-2xl p-10 shadow-xl">
            <h4 className="text-2xl font-semibold mb-6">
              Results Achieved
            </h4>

            <ul className="space-y-3 text-gray-600 dark:text-gray-400">
              <li>✔ 45% Increased Engagement</li>
              <li>✔ 32% Higher Conversion Rate</li>
              <li>✔ Improved User Retention</li>
              <li>✔ Optimized Performance</li>
            </ul>
          </div>
        </div>

        {/* TESTIMONIAL STRIP */}
        <div className="mt-32 mb-20 bg-black dark:bg-white text-white dark:text-black rounded-3xl py-16 px-8 text-center">
          <h3 className="text-3xl font-bold mb-6">
            What Clients Say
          </h3>
          <p className="max-w-2xl mx-auto opacity-80">
            "An exceptional designer who understands both business and user needs.
            Delivered beyond expectations with outstanding communication."
          </p>
          <p className="mt-6 font-semibold">
            — Creative Director, Tech Startup
          </p>
        </div>

      </div>
    </div>
  );
}
