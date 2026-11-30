// Drop each logo into src/assets/logos/ named after the company's `slug`
// (turner-townsend.svg, dsa-architects.png ...). svg, png, webp, jpg and jpeg
// are picked up automatically; until a file exists, the company's name is
// shown as a text wordmark in its place.
const logoModules = import.meta.glob(
  "@/assets/logos/*.{svg,png,webp,jpg,jpeg}",
  {
    eager: true,
    import: "default",
  },
) as Record<string, string>;

const logoFor = (slug: string) =>
  Object.entries(logoModules).find(([path]) =>
    new RegExp(`/${slug}\\.[a-z]+$`, "i").test(path),
  )?.[1];

const companies = [
  { name: "Turner & Townsend", slug: "turner-townsend" },
  { name: "Dar Al-Handasah", slug: "dar-al-handasah" },
  { name: "Shelter Group", slug: "shelter-group" },
  { name: "Boogertman Architects", slug: "boogertman-architects" },
  { name: "DSA Architects", slug: "dsa-architects" },
  { name: "Datum Zero Architects", slug: "datum-zero-architects" },
  { name: "Canaan Developers", slug: "canaan-developers" },
  { name: "Quest Africa", slug: "quest-africa" },
].map((company) => ({ ...company, logo: logoFor(company.slug) }));

const CompaniesSection = () => (
  <section id="companies" className="bg-background py-12 md:py-20">
    <div className="container mx-auto px-6 md:px-12 lg:px-20">
      {/* Heading */}
      <div className="mb-8 md:mb-10">
        <h2 className="text-4xl md:text-5xl font-bold text-foreground">
          Trusted by teams.{" "}
          <span className="text-gradient-gold">Proven through work.</span>
        </h2>
        <p className="mt-2 text-sm md:text-base">
          Selection of companies I’ve had the opportunity to work with and
          contribute to.
        </p>
      </div>

      {/* Logo strip: logos in full colour between two hairlines */}
      <ul className="grid grid-cols-2 items-center gap-x-8 gap-y-10 border-y border-border py-10 sm:grid-cols-4 md:py-12 lg:grid-cols-8">
        {companies.map((company) => (
          <li
            key={company.name}
            className="flex h-20 items-center justify-center md:h-24">
            {company.logo ? (
              <img
                src={company.logo}
                alt={company.name}
                loading="lazy"
                className="max-h-full max-w-full object-contain"
              />
            ) : (
              <span className="text-center text-sm font-bold uppercase leading-tight tracking-wide text-foreground/70">
                {company.name}
              </span>
            )}
          </li>
        ))}
      </ul>

      <p className="mt-5 text-center text-xs font-medium uppercase tracking-wider text-muted-foreground">
        Selected professional experience
      </p>
    </div>
  </section>
);

export default CompaniesSection;
