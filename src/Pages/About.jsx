import { motion } from "framer-motion";

export default function About() {
  return (
    <div className="min-h-screen bg-white dark:bg-[#0c0c12] text-gray-800 dark:text-white pt-28 px-6">

      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          About Me
        </h2>

        <div className="w-16 h-1 bg-black dark:bg-white mb-10"></div>

        {/* Intro Section */}
        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* Left Content */}
          <div>
            <p className="text-lg leading-relaxed text-gray-600 dark:text-gray-300">
              I am a <span className="font-semibold text-black dark:text-white">
              Senior UX/UI Designer</span> with over <span className="font-semibold text-black dark:text-white">
              15 years of experience</span> in the <span className="text-yellow-500 font-semibold">
              Envato market</span>. I have worked with large companies and 
              solved complex design challenges throughout my career.
            </p>

            <p className="mt-6 text-gray-600 dark:text-gray-400">
              My passion lies in creating intuitive digital experiences that blend
              aesthetics with functionality. I focus on user-centered design
              principles to deliver measurable business impact.
            </p>

            <button className="mt-8 px-6 py-3 bg-black dark:bg-white text-white dark:text-black rounded-full font-medium hover:scale-105 transition">
              Download Resume
            </button>
          </div>

          {/* Right Glass Card */}
          <div className="bg-white/60 dark:bg-white/5 backdrop-blur-lg border border-gray-200 dark:border-white/10 rounded-2xl p-8 shadow-xl">

            <h3 className="text-2xl font-semibold mb-6">
              Professional Skills
            </h3>

            {[
              { name: "UI/UX Design", value: "95%" },
              { name: "Web Development", value: "90%" },
              { name: "Brand Identity", value: "85%" },
              { name: "Product Design", value: "88%" },
            ].map((skill, i) => (
              <div key={i} className="mb-6">
                <div className="flex justify-between text-sm mb-2">
                  <span>{skill.name}</span>
                  <span>{skill.value}</span>
                </div>

                <div className="w-full h-2 bg-gray-300 dark:bg-white/10 rounded-full">
                  <div
                    className="h-2 bg-black dark:bg-white rounded-full"
                    style={{ width: skill.value }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20">

          {[
            { number: "15+", label: "Years Experience" },
            { number: "250+", label: "Projects Completed" },
            { number: "120+", label: "Happy Clients" },
            { number: "30+", label: "Awards Won" },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-white/60 dark:bg-white/5 backdrop-blur-lg border border-gray-200 dark:border-white/10 rounded-2xl p-6 text-center hover:scale-105 transition"
            >
              <h4 className="text-3xl font-bold">{item.number}</h4>
              <p className="text-sm mt-2 text-gray-600 dark:text-gray-400">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
