import { FaStar } from "react-icons/fa";

export default function Testimonials() {
  return (
    <section className="min-h-screen bg-white dark:bg-[#0c0c12] text-gray-800 dark:text-white py-28 px-6">

      <div className="max-w-7xl mx-auto">

        {/* SECTION HEADER */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold">
            Trusted by Industry Leaders
          </h2>
          <p className="mt-6 max-w-2xl mx-auto text-gray-600 dark:text-gray-400">
            Strategic partnerships built on trust, performance, and measurable growth.
          </p>
        </div>

        {/* FEATURED CEO TESTIMONIAL */}
        <div className="bg-black dark:bg-white text-white dark:text-black rounded-3xl p-12 md:p-16 mb-24 shadow-2xl">

          <p className="text-xl md:text-2xl leading-relaxed font-medium max-w-4xl">
            "Working with Cameron was a transformative experience for our company.
            His strategic thinking and execution elevated our product positioning,
            resulting in significant business growth and improved user engagement."
          </p>

          <div className="mt-10">
            <h4 className="text-lg font-semibold">
              Michael Anderson
            </h4>
            <p className="opacity-80 text-sm">
              Chief Executive Officer, TechGrowth Inc.
            </p>
          </div>
        </div>

        {/* TESTIMONIAL CARDS GRID */}
        <div className="grid md:grid-cols-3 gap-10">

          {[
            {
              name: "Sophia Turner",
              role: "Marketing Director, FinEdge",
              text: "A true professional who blends creativity with strategic clarity. Exceptional delivery and communication.",
            },
            {
              name: "Daniel Brooks",
              role: "Founder, SaaSify",
              text: "Our product conversions increased dramatically after the redesign. Outstanding UX expertise.",
            },
            {
              name: "Olivia Bennett",
              role: "Product Head, InnovateX",
              text: "Clear thinking, clean execution, and strong leadership throughout the project lifecycle.",
            },
            {
              name: "James Carter",
              role: "CEO, NextWave Digital",
              text: "Delivered beyond expectations with precision and high business understanding.",
            },
            {
              name: "Emma Richardson",
              role: "COO, BrightLabs",
              text: "Highly dependable partner for long-term digital transformation initiatives.",
            },
            {
              name: "William Scott",
              role: "VP Strategy, MarketHub",
              text: "Brilliant attention to detail and unmatched product design clarity.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-white/60 dark:bg-white/5 backdrop-blur-lg border border-gray-200 dark:border-white/10 rounded-2xl p-8 shadow-lg hover:scale-105 transition duration-300"
            >
              {/* Stars */}
              <div className="flex gap-1 text-yellow-500 mb-4">
                {[...Array(5)].map((_, index) => (
                  <FaStar key={index} size={14} />
                ))}
              </div>

              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-6">
                "{item.text}"
              </p>

              <h4 className="font-semibold">{item.name}</h4>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                {item.role}
              </p>
            </div>
          ))}
        </div>

        {/* TRUST STRIP */}
        <div className="mt-28 text-center">
          <h3 className="text-3xl font-bold mb-6">
            120+ Global Clients. 250+ Successful Projects.
          </h3>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            From startups to enterprise organizations, delivering scalable and
            high-impact digital solutions across industries.
          </p>
        </div>

      </div>
    </section>
  );
}
