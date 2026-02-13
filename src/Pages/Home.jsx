import {
  FaFacebookF,
  FaTwitter,
  FaBehance,
  FaDribbble,
} from "react-icons/fa";
import {
  SiWordpress,
  SiAdobe,
  SiFigma,
  SiAdobephotoshop,
  SiCanva,
  SiHtml5,
} from "react-icons/si";
import Testimonials from "./Testimonials";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0c0c12] text-white relative overflow-hidden">

      {/* Subtle Background Lines */}
      <div className="absolute inset-0 opacity-[0.05] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:60px_60px]" />

      {/* HERO SECTION */}
      <div className="max-w-7xl mx-auto px-6 pt-28 pb-20 relative z-10">

        <div className="grid md:grid-cols-2 items-center gap-10">

          {/* LEFT IMAGE */}
          <div className="relative flex justify-center md:justify-start">
            <div className="absolute w-80 h-80 bg-white/5 rounded-full blur-3xl"></div>

            <img
              src="https://i.pravatar.cc/500"
              alt="profile"
              className="relative z-10 w-72 md:w-80"
            />
          </div>

          {/* RIGHT CONTENT */}
          <div className="text-center md:text-left">

            <p className="text-gray-400 text-sm">Hi there 👋 I'm</p>

            <h1 className="text-5xl md:text-6xl font-bold mt-3 leading-tight">
              RS Design Studio
            </h1>

            <p className="text-gray-400 mt-6 max-w-lg mx-auto md:mx-0">
              I believe that collaboration and creativity are the essence of progress.
              And I am dedicated to bringing a fresh perspective to every project undertaken.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4 mt-8 justify-center md:justify-start">
              <button className="px-6 py-3 bg-white text-black rounded-full font-medium hover:scale-105 transition">
                Let's Talk →
              </button>

              <button className="px-6 py-3 border border-white/30 rounded-full hover:bg-white/10 transition">
                Download CV →
              </button>
            </div>

            {/* Social Icons */}
            <div className="flex gap-4 mt-8 justify-center md:justify-start">
              {[FaFacebookF, FaTwitter, FaBehance, FaDribbble].map(
                (Icon, i) => (
                  <div
                    key={i}
                    className="w-10 h-10 flex items-center justify-center rounded-full border border-white/20 hover:bg-white/10 transition"
                  >
                    <Icon size={14} />
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </div>

      {/* BIG OUTLINE TEXT */}
      <h2 className="absolute bottom-52 left-1/2 -translate-x-1/2 text-6xl md:text-[120px] font-bold text-transparent stroke-text opacity-20 whitespace-nowrap">
        UI UX DESIGNER
      </h2>

      {/* SKILLS SECTION */}
      <div className="max-w-7xl mx-auto px-6 pb-20 relative z-10">

        <div className="grid grid-cols-2 md:grid-cols-6 gap-6">

          {[
            { icon: <SiWordpress />, percent: "85%", name: "WordPress" },
            { icon: <SiAdobe />, percent: "90%", name: "Adobe XD" },
            { icon: <SiFigma />, percent: "80%", name: "Figma" },
            { icon: <SiAdobephotoshop />, percent: "75%", name: "Photoshop" },
            { icon: <SiCanva />, percent: "90%", name: "Canva" },
            { icon: <SiHtml5 />, percent: "95%", name: "HTML" },
          ].map((skill, i) => (
            <div
              key={i}
              className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6 text-center hover:scale-105 transition"
            >
              <div className="w-16 h-16 mx-auto flex items-center justify-center rounded-full bg-black border border-white/20 text-xl">
                {skill.icon}
              </div>

              <p className="mt-4 text-lg font-semibold">{skill.percent}</p>
              <p className="text-xs text-gray-400 mt-1">{skill.name}</p>
            </div>
          ))}
        </div>
      </div>
      <Testimonials />
    </div>
  );
}
