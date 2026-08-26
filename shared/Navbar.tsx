import { Link } from "react-router";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "#" },
  { label: "Buying House", href: "#" },
  { label: "Factory & Machinery", href: "#" },
  { label: "Global Partners", href: "#" },
];

export default function Navbar() {
  return (
    <header className="w-full bg-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:gap-5 sm:px-6 lg:flex-nowrap">
        <div className="flex items-center gap-3">
          <Link to="/" className="flex items-center gap-1.5">
            <img
              src="/image%202.png"
              alt=""
              className="h-7 w-auto"
            />
            <span className="hidden text-xs font-bold uppercase leading-tight tracking-wide text-gray-900 sm:inline-block">
              Alliance
              <br />
              Sourcing BD
            </span>
          </Link>

          <div className="h-6 w-px bg-gray-200" />

          <Link to="/" className="flex items-center gap-1.5">
            <img
              src="/Vector.png"
              alt=""
              className="h-7 w-auto"
            />
            <span className="hidden text-xs font-bold uppercase leading-tight tracking-wide text-gray-900 sm:inline-block">
              Alliance
              <br />
              Apparels BD
            </span>
          </Link>
        </div>

        {/* Nav links */}
        <nav className="order-3 flex w-full items-center gap-4 overflow-x-auto pb-1 lg:order-none lg:w-auto lg:gap-5 lg:overflow-visible lg:pb-0">
          {navLinks.map((link, index) => (
            <Link
              key={link.href}
              to={link.href}
              className={`whitespace-nowrap text-sm font-medium transition-colors ${
                index === 0
                  ? "text-sky-500"
                  : "text-gray-700 hover:text-sky-500"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* CTA button */}
        <Link
          to="/contact"
          className="shrink-0 rounded-full bg-linear-to-r from-sky-400 to-blue-600 px-4 py-2 text-xs font-semibold text-white shadow-md shadow-blue-500/30 transition hover:shadow-lg hover:shadow-blue-500/40 sm:px-5 sm:text-sm"
        >
          Speak with us
        </Link>
      </div>
    </header>
  );
}
