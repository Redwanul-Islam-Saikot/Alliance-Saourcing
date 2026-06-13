import { Award, Handshake, MessagesSquare, ShoppingCart } from "./icons";

const steps = [
  {
    icon: MessagesSquare,
    iconColor: "text-orange-500",
    title: "Consultation",
    description:
      "We listen to your needs and understand your specifications",
  },
  {
    icon: Handshake,
    iconColor: "text-orange-500",
    title: "Supplier match",
    description:
      "We match you with manufacturers who meet your standards",
  },
  {
    icon: ShoppingCart,
    iconColor: "text-gray-700",
    title: "Order management",
    description:
      "We negotiate terms and oversee production from start to finish",
  },
  {
    icon: Award,
    iconColor: "text-gray-700",
    title: "Quality check",
    description:
      "Every batch is tested against your specifications and standards",
  },
];

export default function HowWeWork() {
  return (
    <section className="bg-white py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-12">
          {/* Left column */}
          <div>
            <p className="mb-2 text-sm font-bold tracking-wide text-gray-900">
              Process
            </p>
            <h2 className="mb-6 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl lg:mb-8 lg:text-5xl">
              How we work
            </h2>
            <button className="rounded-md border border-gray-300 px-6 py-2.5 text-sm font-semibold text-gray-900 transition hover:bg-gray-50">
              Discuss
            </button>
          </div>

          {/* Right column: timeline */}
          <div>
            {steps.map((step, index) => (
              <div key={step.title} className="flex gap-4 sm:gap-6">
                {/* Icon + connecting line */}
                <div className="flex flex-col items-center">
                  <step.icon
                    className={`h-7 w-7 shrink-0 ${step.iconColor}`}
                    strokeWidth={1.75}
                  />
                  {index < steps.length - 1 && (
                    <div className="my-2 w-px flex-1 border-l border-dashed border-gray-300" />
                  )}
                </div>

                {/* Text */}
                <div className={index < steps.length - 1 ? "pb-8 sm:pb-12" : ""}>
                  <h3 className="mb-2 text-xl font-semibold text-gray-900 sm:text-2xl">
                    {step.title}
                  </h3>
                  <p className="text-gray-600">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
