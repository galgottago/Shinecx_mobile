import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import projectAtlas from "@/assets/project-atlas.png";
import projectMeridian from "@/assets/project-meridian.png";
import projectNexus from "@/assets/project-nexus.png";
import projectForge from "@/assets/project-forge.png";
import projectVantage from "@/assets/project-vantage.png";

const projects = [
  {
    id: "atlas",
    title: "Atlas",
    category: "DCS Commissioning — Petrochemical",
    location: "Oman",
    year: "2024",
    image: projectAtlas,
  },
  {
    id: "meridian",
    title: "Meridian",
    category: "Power Generation Control Systems",
    location: "South Africa",
    year: "2024",
    image: projectMeridian,
  },
  {
    id: "nexus",
    title: "Nexus",
    category: "SCADA Validation — Water Treatment",
    location: "Australia",
    year: "2023",
    image: projectNexus,
  },
  {
    id: "forge",
    title: "Forge",
    category: "PLC Commissioning — Steel Manufacturing",
    location: "Germany",
    year: "2023",
    image: projectForge,
  },
  {
    id: "vantage",
    title: "Vantage",
    category: "SIS Validation — LNG Terminal",
    location: "Qatar",
    year: "2024",
    image: projectVantage,
  },
];

export default function Projects() {
  return (
    <section id="work" className="py-24 px-6 bg-background">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-24">
          <h2 className="font-display text-5xl md:text-7xl font-bold tracking-tight">Projects.</h2>
          <p className="text-muted-foreground mt-4 md:mt-0 max-w-sm">
            A selection of control system commissioning and validation projects delivered across the globe.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-16 md:gap-y-32">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: (index % 2) * 0.2 }}
              className={`group cursor-pointer ${index % 2 === 1 ? "md:mt-32" : ""}`}
            >
              <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-card hover-glow hover-glow-chrome mb-6 transition-all duration-300">
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors duration-500 z-10" />
                <motion.img
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.7, ease: "easeOut" }}
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />

                {/* Location badge */}
                <div className="absolute bottom-4 left-4 z-20 px-3 py-1.5 rounded-full glass-panel text-xs font-medium tracking-wide text-white/80">
                  {project.location}
                </div>

                <div className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <ArrowUpRight className="w-5 h-5 text-white" />
                </div>
              </div>

              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-display text-3xl font-semibold mb-1 group-hover:text-gradient-chrome transition-colors">{project.title}</h3>
                  <p className="text-muted-foreground text-sm">{project.category}</p>
                </div>
                <span className="text-sm font-mono text-muted-foreground mt-1">{project.year}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
