import { Box, ClipboardList, Monitor, ShoppingBasket } from "./icons";

const services = [
  {
    icon: ClipboardList,
    title: "Product development and sampling",
    description: "We create samples that match your vision exactly",
    highlight: true,
  },
  {
    icon: Box,
    title: "Supplier selection and evaluation",
    description: "We find manufacturers who meet your standards",
    highlight: false,
  },
  {
    icon: ShoppingBasket,
    title: "Price negotiation and order placement",
    description: "We secure the best terms for your orders",
    highlight: false,
  },
  {
    icon: Monitor,
    title: "Production follow-up and quality inspection",
    description: "We monitor every batch from start to shipment",
    highlight: false,
  },
];

export default function BuyingHouseServicesGrid() {
  return (
    <section className="bg-white py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Heading */}
        <div className="mb-10 text-center sm:mb-14 lg:mb-16">
          <p className="mb-2 text-sm font-bold tracking-wide text-gray-900">
            Services
          </p>
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Buying house services
          </h2>
          <p className="text-base text-gray-600 sm:text-lg">
            We manage every step of your sourcing journey with precision
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {services.map((service) => (
            <div
              key={service.title}
              className={`rounded-xl ${
                service.highlight
                  ? "bg-sky-500 text-white"
                  : "border border-gray-200 bg-white text-gray-900"
              } p-6 sm:p-8`}
            >
              <service.icon
                className={`mb-6 h-7 w-7 ${
                  service.highlight ? "text-white" : "text-gray-900"
                }`}
                strokeWidth={1.75}
              />
              <h3 className="mb-2 text-xl font-semibold">{service.title}</h3>
              <p
                className={
                  service.highlight ? "text-sky-50" : "text-gray-600"
                }
              >
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
