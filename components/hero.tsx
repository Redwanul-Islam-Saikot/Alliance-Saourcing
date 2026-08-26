import type { ReactElement, SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;
type IconComponent = (props: IconProps) => ReactElement;

const features = [
  {
    icon: "hq" as const,
    title: "Quality assurance",
    description: "Rigorous testing at every production stage",
    highlight: true,
  },
  {
    icon: Waves,
    iconColor: "text-blue-600",
    title: "Ethical sourcing",
    description: "Fair wages and safe working conditions",
    highlight: false,
  },
  {
    icon: Banknote,
    iconColor: "text-green-600",
    title: "On-time delivery",
    description: "Your deadlines are our commitments",
    highlight: false,
  },
  {
    icon: Globe,
    iconColor: "text-blue-600",
    title: "Global network",
    description: "Connected across Bangladesh and beyond",
    highlight: false,
  },
];

function Waves(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M3 8c2.25 0 2.25-2 4.5-2S9.75 8 12 8s2.25-2 4.5-2S18.75 8 21 8M3 14c2.25 0 2.25-2 4.5-2s2.25 2 4.5 2 2.25-2 4.5-2M3 20c2.25 0 2.25-2 4.5-2s2.25 2 4.5 2 2.25-2 4.5-2 2.25 2 4.5 2"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Banknote(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <rect
        x="3"
        y="6"
        width="18"
        height="12"
        rx="2"
        stroke="currentColor"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="12" r="2.5" stroke="currentColor" />
      <path
        d="M6.5 9.5h.01M17.5 14.5h.01"
        stroke="currentColor"
        strokeLinecap="round"
      />
    </svg>
  );
}

function Globe(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <circle cx="12" cy="12" r="9" stroke="currentColor" />
      <path
        d="M3 12h18M12 3c2.25 2.4 3.38 5.4 3.38 9S14.25 18.6 12 21M12 3C9.75 5.4 8.62 8.4 8.62 12S9.75 18.6 12 21"
        stroke="currentColor"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function Hero() {
  return (
    <>
      {/* 1. Main Hero Banner */}
      <section className="relative bg-slate-900 py-20 lg:py-32 text-white">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <span className="rounded-full bg-blue-500/10 px-3 py-1 text-sm font-semibold text-blue-400 border border-blue-500/20">
            Leading Apparel Sourcing Partner
          </span>
          <h1 className="mt-6 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            ALLIANCE SOURCING BD
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-300">
            Connecting global fashion brands with world-class garment manufacturing in Bangladesh. Quality, sustainability, and efficiency in every thread.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <a
              href="#contact"
              className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-md hover:bg-blue-500 transition"
            >
              Get Started
            </a>
            <a
              href="#services"
              className="rounded-lg bg-slate-800 px-6 py-3 text-sm font-semibold text-slate-200 hover:bg-slate-700 transition"
            >
              Our Services
            </a>
          </div>
        </div>
      </section>

      {/* 2. What Sets Us Apart */}
      <section className="bg-white py-14 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          {/* Heading */}
          <div className="mb-10 text-center sm:mb-14 lg:mb-16">
            <p className="mb-2 text-sm font-bold tracking-wide text-gray-900">
              Why
            </p>
            <h2 className="mb-4 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
              What sets us apart
            </h2>
            <p className="text-lg text-gray-600">
              We stand behind every garment
            </p>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <div
                key={feature.title}
                className={`rounded-xl border border-gray-200 p-6 ${
                  feature.highlight ? "bg-gray-100" : "bg-white"
                }`}
              >
                {/* Icon */}
                {feature.icon === "hq" ? (
                  <div className="mb-6 inline-flex items-center justify-center rounded-md border-2 border-orange-400 px-2 py-1">
                    <span className="text-sm font-bold text-orange-500">
                      HQ
                    </span>
                  </div>
                ) : (
                  (() => {
                    const Icon = feature.icon as IconComponent;

                    return (
                      <Icon
                        className={`mb-6 h-8 w-8 ${feature.iconColor}`}
                        strokeWidth={2}
                      />
                    );
                  })()
                )}

                {/* Title */}
                <h3 className="mb-2 text-xl font-bold text-gray-900 sm:text-2xl">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
