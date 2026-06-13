import { Box, ShoppingBasket, UserCheck } from "./icons";

const services = [
  {
    icon: UserCheck,
    label: "Product development and sampling",
  },
  {
    icon: Box,
    label: "Supplier selection and evaluation",
  },
  {
    icon: ShoppingBasket,
    label: "Price negotiation and order placement",
  },
];

export default function BuyingHouseServices() {
  return (
    <section className="bg-orange-50 py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-12">
          {/* Image */}
          {/* Replace with your own buying-house / warehouse photo */}
          <img
            src="/Services.png"
            alt="Buying house warehouse with clothing displays"
            className="aspect-[4/3] w-full rounded-xl object-cover sm:rounded-2xl lg:aspect-[5/4]"
          />

          {/* Text content */}
          <div>
            <p className="mb-2 text-sm font-bold tracking-wide text-gray-900">
              Services
            </p>
            <h2 className="mb-5 text-3xl font-bold leading-tight tracking-tight text-gray-900 sm:text-4xl lg:mb-6 lg:text-5xl">
              Professional buying house services
            </h2>
            <p className="mb-6 text-base leading-7 text-gray-700 sm:mb-8 sm:text-lg">
              We handle the complexity of sourcing so you can focus on your
              business. Our buying house team brings years of experience in
              connecting buyers with the right manufacturers.
            </p>

            {/* Bullet list */}
            <ul className="mb-8 space-y-4">
              {services.map((service) => (
                <li key={service.label} className="flex items-center gap-3">
                  <service.icon
                    className="h-5 w-5 shrink-0 text-gray-900"
                    strokeWidth={1.75}
                  />
                  <span className="text-sm text-gray-800 sm:text-base">{service.label}</span>
                </li>
              ))}
            </ul>

            {/* CTA */}
            <button className="rounded-md border border-gray-300 bg-white px-6 py-2.5 text-sm font-semibold text-gray-900 transition hover:bg-gray-50">
              Explore
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
