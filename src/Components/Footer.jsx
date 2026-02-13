import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaInstagram,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#0c0c12] dark:bg-black text-white pt-24">

      {/* CTA SECTION */}
      <div className="max-w-7xl mx-auto px-6 mb-20">
        <div className="bg-white text-black dark:bg-white dark:text-black rounded-3xl py-16 px-10 text-center shadow-xl">
          <h2 className="text-3xl md:text-4xl font-bold">
            Ready to Elevate Your Brand?
          </h2>
          <p className="mt-6 max-w-2xl mx-auto text-gray-700">
            Let’s collaborate to build powerful digital experiences that
            drive measurable growth and long-term business impact.
          </p>

          <button className="mt-8 px-8 py-3 bg-black text-white rounded-full font-medium hover:scale-105 transition">
            Schedule a Strategy Call →
          </button>
        </div>
      </div>

      {/* MAIN FOOTER */}
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12 pb-20 border-b border-white/10">

        {/* CEO BLOCK */}
        <div>
          <h3 className="text-2xl font-bold mb-6">
            RS Verma Gonda
          </h3>

          <p className="text-gray-400 leading-relaxed">
            Founder & Lead UX Strategist. Helping businesses transform
            ideas into scalable digital products with strategic design
            and cutting-edge development.
          </p>

          <div className="flex gap-4 mt-6">
            {[FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram].map(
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

        {/* QUICK LINKS */}
        <div>
          <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
          <ul className="space-y-3 text-gray-400">
            <li className="hover:text-white transition cursor-pointer">Home</li>
            <li className="hover:text-white transition cursor-pointer">About</li>
            <li className="hover:text-white transition cursor-pointer">Services</li>
            <li className="hover:text-white transition cursor-pointer">Portfolio</li>
            <li className="hover:text-white transition cursor-pointer">Contact</li>
          </ul>
        </div>

        {/* SERVICES */}
        <div>
          <h4 className="text-lg font-semibold mb-6">Services</h4>
          <ul className="space-y-3 text-gray-400">
            <li>UI/UX Design</li>
            <li>Web Development</li>
            <li>Product Strategy</li>
            <li>Brand Identity</li>
            <li>Consultation</li>
          </ul>
        </div>

        {/* NEWSLETTER */}
        <div>
          <h4 className="text-lg font-semibold mb-6">
            Subscribe to Newsletter
          </h4>

          <p className="text-gray-400 text-sm mb-6">
            Get insights, updates, and industry strategies directly in your inbox.
          </p>

          <div className="flex">
            <input
              type="email"
              placeholder="Your email"
              className="flex-1 p-3 rounded-l-xl bg-white/10 border border-white/20 focus:outline-none"
            />
            <button className="px-6 bg-white text-black rounded-r-xl font-medium hover:opacity-80 transition">
              Subscribe
            </button>
          </div>

          <div className="mt-6 text-gray-400 text-sm">
            📍 Gonda Uttar Pradesh, India <br />
            📞 +91 7905680759 <br />
            ✉ ujjwalfoundation73@gmail.com
          </div>
        </div>
      </div>

      {/* COPYRIGHT */}
      <div className="text-center py-8 text-gray-500 text-sm">
        © {new Date().getFullYear()} RS Verma. All rights reserved.
      </div>

    </footer>
  );
}
