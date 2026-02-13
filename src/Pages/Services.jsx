import {
  FaLaptopCode,
  FaPalette,
  FaMobileAlt,
  FaSearch,
  FaRocket,
  FaLayerGroup,
} from "react-icons/fa";

export default function Services() {
  return (
    <div className="min-h-screen bg-white dark:bg-[#0c0c12] text-gray-800 dark:text-white pt-28 px-6">

      <div className="max-w-7xl mx-auto">

        {/* HERO */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold">
            My Professional Services
          </h2>
          <p className="mt-6 max-w-2xl mx-auto text-gray-600 dark:text-gray-400">
            Delivering high-quality digital experiences that combine aesthetics,
            usability and performance to grow your business.
          </p>
        </div>

        {/* SERVICES GRID */}
        <div className="grid md:grid-cols-3 gap-8">

          {[
            {
              icon: <FaPalette />,
              title: "UI Design",
              desc: "Modern, clean and visually engaging interface designs tailored for your brand.",
            },
            {
              icon: <FaSearch />,
              title: "UX Research",
              desc: "User research, wireframing, prototyping and testing for optimal user journeys.",
            },
            {
              icon: <FaLaptopCode />,
              title: "Web Development",
              desc: "High performance, responsive websites built with modern technologies.",
            },
            {
              icon: <FaMobileAlt />,
              title: "Mobile App Design",
              desc: "Intuitive and scalable mobile experiences for iOS & Android.",
            },
            {
              icon: <FaLayerGroup />,
              title: "Brand Identity",
              desc: "Logo, typography and complete branding systems that stand out.",
            },
            {
              icon: <FaRocket />,
              title: "Product Strategy",
              desc: "From idea validation to launch strategy and growth optimization.",
            },
          ].map((service, i) => (
            <div
              key={i}
              className="bg-white/60 dark:bg-white/5 backdrop-blur-lg border border-gray-200 dark:border-white/10 rounded-2xl p-8 hover:scale-105 transition duration-300 shadow-lg"
            >
              <div className="w-14 h-14 flex items-center justify-center rounded-full bg-black dark:bg-white text-white dark:text-black text-xl mb-6">
                {service.icon}
              </div>

              <h3 className="text-xl font-semibold mb-4">
                {service.title}
              </h3>

              <p className="text-gray-600 dark:text-gray-400">
                {service.desc}
              </p>
            </div>
          ))}
        </div>

        {/* PROCESS SECTION */}
        <div className="mt-28">
          <h3 className="text-3xl font-bold text-center mb-16">
            My Working Process
          </h3>

          <div className="grid md:grid-cols-4 gap-8 text-center">

            {[
              { step: "01", title: "Research" },
              { step: "02", title: "Planning" },
              { step: "03", title: "Design & Build" },
              { step: "04", title: "Launch" },
            ].map((item, i) => (
              <div key={i} className="relative">
                <div className="text-5xl font-bold text-gray-200 dark:text-white/10">
                  {item.step}
                </div>
                <h4 className="mt-4 text-lg font-semibold">
                  {item.title}
                </h4>
              </div>
            ))}
          </div>
        </div>

        {/* WHY CHOOSE ME */}
        <div className="mt-28 grid md:grid-cols-2 gap-12 items-center">

          <div>
            <h3 className="text-3xl font-bold mb-6">
              Why Choose Me?
            </h3>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              I combine strategic thinking with creative design to deliver
              impactful digital solutions. My experience across multiple industries
              ensures a balance between business goals and user needs.
            </p>

            <ul className="mt-8 space-y-3">
              <li>✔ User-Centered Design</li>
              <li>✔ Performance Optimized Development</li>
              <li>✔ Clean & Scalable Code</li>
              <li>✔ Long-term Client Support</li>
            </ul>
          </div>

          <div className="bg-white/60 dark:bg-white/5 backdrop-blur-lg border border-gray-200 dark:border-white/10 rounded-2xl p-10 shadow-xl">
            <h4 className="text-2xl font-semibold mb-6">
              Technology Stack
            </h4>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <span>React</span>
              <span>Next.js</span>
              <span>Tailwind CSS</span>
              <span>Figma</span>
              <span>Node.js</span>
              <span>Framer Motion</span>
            </div>
          </div>
        </div>

        {/* CTA SECTION */}
        <div className="mt-32 mb-20 text-center bg-black dark:bg-white text-white dark:text-black rounded-3xl py-16 px-6">
          <h3 className="text-3xl font-bold">
            Have a project in mind?
          </h3>
          <p className="mt-4 opacity-80">
            Let's work together to create something amazing.
          </p>

          <button className="mt-8 px-8 py-3 bg-white dark:bg-black text-black dark:text-white rounded-full font-medium hover:scale-105 transition">
            Get In Touch →
          </button>
        </div>

      </div>
    </div>
  );
}
