import { motion } from "framer-motion";
import { Building2, MapPin } from "lucide-react";

const companies = [
  {
    name: "Kigali Finance Holdings",
    project: "Kigali Finance & Business Square",
    role: "Senior Structural Engineer",
    location: "Kigali, Rwanda",
    period: "Aug 2019 – Dec 2022",
    sector: "Commercial",
  },
  {
    name: "Government of Rwanda — Vision City",
    project: "Vision City Rwanda",
    role: "Structural & Civil Consultant",
    location: "Kigali, Rwanda",
    period: "Jun 2019 – Dec 2021",
    sector: "Mixed-Use",
  },
  {
    name: "University of Global Health Equity",
    project: "UGHE Rwanda",
    role: "Structural Engineer",
    location: "Butaro, Rwanda",
    period: "Feb 2018 – Sep 2020",
    sector: "Institutional",
  },
  {
    name: "Catchup Holdings",
    project: "Catchup Rwanda",
    role: "Lead Structural Engineer",
    location: "Kigali, Rwanda",
    period: "May 2023 – Present",
    sector: "Mixed-Use",
    ongoing: true,
  },
  {
    name: "Erbil International Airport Authority",
    project: "Air Cargo Terminal",
    role: "Structural & Civil Designer",
    location: "Erbil, Iraq",
    period: "Apr 2022 – Oct 2023",
    sector: "Aviation",
  },
  {
    name: "Promenade Developments Ltd.",
    project: "Promenade Mall Mombasa",
    role: "Lead Structural Engineer",
    location: "Mombasa, Kenya",
    period: "Mar 2021 – Nov 2022",
    sector: "Commercial",
  },
  {
    name: "Tilisi Developments",
    project: "The Mist Tilisi",
    role: "Structural Engineer of Record",
    location: "Nairobi, Kenya",
    period: "Jan 2021 – Dec 2022",
    sector: "Residential",
  },
  {
    name: "Reflection Properties",
    project: "Reflection Villas Lavington",
    role: "Structural Engineer of Record",
    location: "Nairobi, Kenya",
    period: "Jan 2022 – Aug 2023",
    sector: "Residential",
  },
];

const CompaniesSection = () => (
  <section id="companies" className="py-16 md:py-4 bg-background">
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16 flex flex-col items-center">
        <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
          Companies I've Worked With
        </h2>
        <p className="text-muted-foreground max-w-xl">
          Developers, institutions and public bodies I've delivered structural
          and civil engineering for across East Africa and beyond.
        </p>
      </motion.div>

      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
        {companies.map((company, i) => (
          <motion.div
            key={company.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: (i % 2) * 0.1 }}
            className="h-full bg-card border border-border rounded-2xl p-5 md:p-6 flex gap-4 group hover:border-accent/40 hover:shadow-soft hover:-translate-y-0.5 transition-all duration-300">
            <Building2 className="text-accent shrink-0 mt-1" size={20} />
            <div className="flex-1">
              <h3 className="font-display text-sm md:text-base font-bold text-foreground group-hover:text-accent transition-colors">
                {company.name}
              </h3>
              <p className="text-xs md:text-sm text-muted-foreground mt-1">
                {company.project} · {company.role}
              </p>
              <div className="flex flex-wrap items-center gap-2 mt-2">
                <span className="px-2 py-0.5 text-[10px] md:text-xs rounded-sm bg-secondary text-secondary-foreground">
                  {company.sector}
                </span>
                {company.ongoing && (
                  <span className="px-2 py-0.5 text-[10px] md:text-xs rounded-sm bg-accent/10 text-accent">
                    Ongoing
                  </span>
                )}
                <span className="flex items-center gap-1 text-[10px] md:text-xs text-muted-foreground">
                  <MapPin size={10} /> {company.location}
                </span>
                <span className="text-[10px] md:text-xs text-muted-foreground">
                  {company.period}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default CompaniesSection;
