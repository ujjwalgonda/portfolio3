import { Link } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  return (
    <nav className="fixed w-full top-0 z-50 backdrop-blur-lg bg-white/10 dark:bg-black/40 border-b border-white/20">
      <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
        <h1 className="text-xl font-bold text-white">RS Verma Gonda</h1>

        <div className="hidden md:flex gap-8 text-white">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/services">Services</Link>
          <Link to="/portfolio">Portfolio</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <ThemeToggle />
      </div>
    </nav>
  );
}
