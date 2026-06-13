import { Link } from "react-router";
import type { SVGProps } from "react";

const quickLinks = [
  { label: "About us", href: "/about" },
  { label: "Our services", href: "/services" },
  { label: "Factory network", href: "/factory-network" },
  { label: "Quality control", href: "/quality-control" },
  { label: "Contact us", href: "/contact" },
];

const socialLinks = [
  { label: "Facebook", href: "https://facebook.com", icon: Facebook },
  { label: "Instagram", href: "https://instagram.com", icon: Instagram },
  { label: "X", href: "https://x.com", icon: XIcon },
  { label: "LinkedIn", href: "https://linkedin.com", icon: Linkedin },
  { label: "YouTube", href: "https://youtube.com", icon: Youtube },
];

type IconProps = SVGProps<SVGSVGElement>;

function Facebook(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M13.5 22v-8h2.68l.4-3.12H13.5V8.9c0-.9.25-1.52 1.55-1.52h1.65V4.6c-.8-.09-1.61-.13-2.42-.13-2.4 0-4.05 1.47-4.05 4.16v2.25H7.5V14h2.73v8h3.27Z" />
    </svg>
  );
}

function Instagram(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="5"
        stroke="currentColor"
        strokeWidth="2"
      />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
      <circle cx="17.5" cy="6.5" r="1.25" fill="currentColor" />
    </svg>
  );
}

function XIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      {...props}
    >
      <path d="M18.244 2H21.5l-7.5 8.57L22 22h-6.872l-5.39-6.78L3.5 22H.244l8.04-9.19L1 2h6.872l4.94 6.21L18.244 2Zm-2.41 18h2.07L8.24 4H6.05l9.784 16Z" />
    </svg>
  );
}

function Linkedin(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M6.94 8.98H3.82V20h3.12V8.98ZM5.38 4a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6Zm14.8 9.94c0-3.3-1.76-4.84-4.1-4.84a3.55 3.55 0 0 0-3.2 1.76h-.04V8.98H9.86V20h3.1v-5.45c0-1.44.27-2.83 2.05-2.83 1.76 0 1.78 1.65 1.78 2.92V20h3.1l.29-6.06Z" />
    </svg>
  );
}

function Youtube(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M21.58 7.19a2.74 2.74 0 0 0-1.93-1.94C17.95 4.8 12 4.8 12 4.8s-5.95 0-7.65.45a2.74 2.74 0 0 0-1.93 1.94A28.6 28.6 0 0 0 2 12a28.6 28.6 0 0 0 .42 4.81 2.74 2.74 0 0 0 1.93 1.94c1.7.45 7.65.45 7.65.45s5.95 0 7.65-.45a2.74 2.74 0 0 0 1.93-1.94A28.6 28.6 0 0 0 22 12a28.6 28.6 0 0 0-.42-4.81ZM10 15.2V8.8l5.2 3.2L10 15.2Z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12">
        <div className="flex flex-col justify-between gap-10 lg:flex-row">
          {/* Logo + Address + Contact */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-3">
              <img
                src="/image%202.png"
                alt=""
                className="h-12 w-auto"
              />
              <span className="text-base font-bold leading-tight tracking-wide sm:text-lg">
                ALLIANCE
                <br />
                SOURCING BD
              </span>
            </Link>

            <div>
              <h3 className="mb-2 font-bold">Address</h3>
              <p className="max-w-md text-sm leading-6 text-gray-300 sm:text-base">
                Asha Plaza (2nd floor), Hemayetpur, Savar, Dhaka, Bangladesh.
              </p>
            </div>

            <div>
              <h3 className="mb-2 font-bold">Contact</h3>
              <p>
                <a
                  href="tel:01716054044"
                  className="text-gray-300 underline hover:text-white"
                >
                  01716054044
                </a>
              </p>
              <p>
                <a
                  href="mailto:faroque71@gmail.com"
                  className="text-gray-300 underline hover:text-white"
                >
                  faroque71@gmail.com
                </a>
              </p>
            </div>

            {/* Social icons */}
            <div className="flex items-center gap-3">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-black transition hover:bg-gray-200"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div className="text-left lg:text-right">
            <h3 className="mb-4 text-xl font-semibold sm:text-2xl">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="font-medium text-gray-200 hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-gray-700 pt-6 sm:flex-row sm:items-center">
          <p className="text-sm text-gray-300 sm:text-base">&copy; 2026 Alliance Sourcing BD</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-gray-300 sm:text-base">
            <Link to="/privacy-policy" className="underline hover:text-white">
              Privacy policy
            </Link>
            <Link to="/terms-of-service" className="hover:text-white">
              Terms of service
            </Link>
            <Link to="/cookie-settings" className="underline hover:text-white">
              Cookie settings
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
