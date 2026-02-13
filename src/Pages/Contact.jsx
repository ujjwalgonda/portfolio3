import { useState } from "react";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message Sent Successfully 🚀");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-white dark:bg-[#0c0c12] text-gray-800 dark:text-white pt-28 px-6">

      <div className="max-w-7xl mx-auto">

        {/* HERO */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold">
            Let's Work Together
          </h2>
          <p className="mt-6 max-w-2xl mx-auto text-gray-600 dark:text-gray-400">
            Have a project in mind or just want to say hello? I'd love to hear from you.
          </p>
        </div>

        {/* CONTACT INFO CARDS */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">

          {[
            {
              icon: <FaPhoneAlt />,
              title: "Phone",
              value: "+91 7398674015",
            },
            {
              icon: <FaEnvelope />,
              title: "Email",
              value: "ujjwalfoundation73@gmail.com",
            },
            {
              icon: <FaMapMarkerAlt />,
              title: "Location",
              value: "Gonda, Uttar Pradesh, India",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-white/60 dark:bg-white/5 backdrop-blur-lg border border-gray-200 dark:border-white/10 rounded-2xl p-8 text-center shadow-lg hover:scale-105 transition"
            >
              <div className="w-14 h-14 mx-auto flex items-center justify-center rounded-full bg-black dark:bg-white text-white dark:text-black text-xl mb-6">
                {item.icon}
              </div>
              <h3 className="text-xl font-semibold mb-2">
                {item.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                {item.value}
              </p>
            </div>
          ))}
        </div>

        {/* CONTACT FORM + SIDE INFO */}
        <div className="grid md:grid-cols-2 gap-12 items-start">

          {/* FORM */}
          <form
            onSubmit={handleSubmit}
            className="bg-white/60 dark:bg-white/5 backdrop-blur-lg border border-gray-200 dark:border-white/10 rounded-2xl p-10 shadow-xl"
          >
            <h3 className="text-2xl font-semibold mb-8">
              Send Me a Message
            </h3>

            <div className="space-y-6">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={form.name}
                onChange={handleChange}
                required
                className="w-full p-4 rounded-xl bg-transparent border border-gray-300 dark:border-white/20 focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white"
              />

              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full p-4 rounded-xl bg-transparent border border-gray-300 dark:border-white/20 focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white"
              />

              <textarea
                name="message"
                rows="5"
                placeholder="Your Message"
                value={form.message}
                onChange={handleChange}
                required
                className="w-full p-4 rounded-xl bg-transparent border border-gray-300 dark:border-white/20 focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white"
              ></textarea>
            </div>

            <button
              type="submit"
              className="mt-8 px-8 py-3 bg-black dark:bg-white text-white dark:text-black rounded-full font-medium hover:scale-105 transition"
            >
              Send Message →
            </button>
          </form>

          {/* SIDE CONTENT */}
          <div>
            <h3 className="text-2xl font-semibold mb-6">
              Frequently Asked Questions
            </h3>

            <div className="space-y-6">
              <div className="bg-white/60 dark:bg-white/5 backdrop-blur-lg border border-gray-200 dark:border-white/10 rounded-2xl p-6">
                <h4 className="font-semibold mb-2">
                  What is your project turnaround time?
                </h4>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  Typically between 2-6 weeks depending on complexity and scope.
                </p>
              </div>

              <div className="bg-white/60 dark:bg-white/5 backdrop-blur-lg border border-gray-200 dark:border-white/10 rounded-2xl p-6">
                <h4 className="font-semibold mb-2">
                  Do you offer ongoing support?
                </h4>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  Yes, I provide long-term maintenance and product optimization.
                </p>
              </div>

              <div className="bg-white/60 dark:bg-white/5 backdrop-blur-lg border border-gray-200 dark:border-white/10 rounded-2xl p-6">
                <h4 className="font-semibold mb-2">
                  Can you work remotely?
                </h4>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  Absolutely. I collaborate with global teams remotely.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* MAP SECTION */}
        <div className="mt-28 mb-20">
          <div className="rounded-3xl overflow-hidden shadow-lg border border-gray-200 dark:border-white/10">
            <iframe
              title="map"
              src="https://maps.google.com/maps?q=New%20Delhi&t=&z=13&ie=UTF8&iwloc=&output=embed"
              className="w-full h-[400px]"
              loading="lazy"
            ></iframe>
          </div>
        </div>

        {/* CTA STRIP */}
        <div className="bg-black dark:bg-white text-white dark:text-black rounded-3xl py-16 px-8 text-center mb-20">
          <h3 className="text-3xl font-bold">
            Ready to Start Your Project?
          </h3>
          <p className="mt-4 opacity-80">
            Let’s create something exceptional together.
          </p>

          <button className="mt-8 px-8 py-3 bg-white dark:bg-black text-black dark:text-white rounded-full font-medium hover:scale-105 transition">
            Book a Consultation →
          </button>
        </div>

      </div>
    </div>
  );
}
