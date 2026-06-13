import { AudioLines, Building2, CreditCard, ShoppingBasket } from "./icons";

const categories = [
  {
    icon: ShoppingBasket,
    title: "Knitwear",
    description: "Sweaters, t-shirts, and knit garments made to order.",
  },
  {
    icon: AudioLines,
    title: "Denim and heavy fabrics",
    description: "Durable denim and canvas for pants and jackets.",
  },
  {
    icon: Building2,
    title: "Woven fabrics",
    description: "Cotton, blends, and specialty woven materials in stock.",
  },
  {
    icon: CreditCard,
    title: "Accessories and trims",
    description:
      "Buttons, zippers, labels, and finishing materials available.",
  },
];

export default function ProductsAndServices() {
  return (
    <section className="bg-white py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-12">
          {/* Image */}
          {/* Replace with your own apparel rack / production photo */}
          <img
            src="/Dress.png"
            alt="Rack of garments ready for production"
            className="aspect-[4/3] w-full rounded-xl object-cover sm:rounded-2xl lg:aspect-[5/4]"
          />

          {/* Text content */}
          <div>
            <p className="mb-2 text-sm font-bold tracking-wide text-gray-900">
              Catalog
            </p>
            <h2 className="mb-5 text-3xl font-bold leading-tight tracking-tight text-gray-900 sm:text-4xl lg:mb-6 lg:text-5xl">
              Products and services
            </h2>
            <p className="mb-6 text-base leading-7 text-gray-700 sm:mb-8 sm:text-lg">
              We source and manage everything you need for apparel
              production. From raw materials to finished goods, we handle it
              all.
            </p>

            {/* Category grid */}
            <div className="mb-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {categories.map((category) => (
                <div key={category.title} className="flex gap-3">
                  <category.icon
                    className="mt-1 h-5 w-5 shrink-0 text-blue-600"
                    strokeWidth={1.75}
                  />
                  <div>
                    <h3 className="mb-1 font-semibold text-gray-900">
                      {category.title}
                    </h3>
                    <p className="text-sm text-gray-500">
                      {category.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <button className="rounded-md border border-gray-300 bg-white px-6 py-2.5 text-sm font-semibold text-gray-900 transition hover:bg-gray-50">
              Browse
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
