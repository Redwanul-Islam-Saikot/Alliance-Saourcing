import { Factory, LifeBuoy, Shirt, TrendingUp, Wrench } from "./icons";

const capabilities = [
  {
    icon: Shirt,
    title: "Garment production support",
    description: "Full-scale manufacturing with quality control at every stage.",
  },
  {
    icon: Wrench,
    title: "Machinery supply and installation",
    description: "We source and install equipment tailored to your needs.",
  },
  {
    icon: LifeBuoy,
    title: "Maintenance and technical support",
    description: "Our team keeps machines running smoothly year-round.",
  },
  {
    icon: TrendingUp,
    title: "Production optimization",
    description: "We improve efficiency and reduce waste on every line.",
  },
];

export default function FactoryAndMachinery() {
  return (
    <section className="bg-orange-50 py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-12">
          {/* Text content */}
          <div>
            <div className="mb-6 inline-flex items-center justify-center rounded-lg bg-orange-400 p-3">
              <Factory className="h-6 w-6 text-white" strokeWidth={1.75} />
            </div>

            <h2 className="mb-4 text-3xl font-bold leading-tight tracking-tight text-gray-900 sm:text-4xl">
              Factory and machinery capabilities
            </h2>
            <p className="mb-6 leading-7 text-gray-700 sm:mb-8">
              We work with modern facilities equipped for precision
              production. Our network includes mills and factories with the
              latest technology.
            </p>

            {/* Capability grid */}
            <div className="mb-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {capabilities.map((capability) => (
                <div key={capability.title} className="flex gap-3">
                  <capability.icon
                    className="mt-1 h-5 w-5 shrink-0 text-orange-500"
                    strokeWidth={1.75}
                  />
                  <div>
                    <h3 className="mb-1 text-sm font-semibold text-gray-900">
                      {capability.title}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {capability.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <button className="rounded-md border border-gray-300 bg-white px-6 py-2.5 text-sm font-semibold text-gray-900 transition hover:bg-gray-50">
              Details
            </button>
          </div>

          {/* Image */}
          {/* Replace with your own factory / sewing machine photo */}
          <img
            src="/Machine.png"
            alt="Worker operating an industrial sewing machine"
            className="aspect-[4/3] w-full rounded-xl object-cover sm:rounded-2xl lg:aspect-square"
          />
        </div>
      </div>
    </section>
  );
}
