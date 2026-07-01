import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import projectAtlas from "@/assets/project-atlas.webp";
import projectMeridian from "@/assets/project-meridian.png";
import projectNexus from "@/assets/project-nexus.png";
import projectForge from "@/assets/project-forge.png";
import projectVantage from "@/assets/project-vantage.png";

const projects = [
  {
    id: "lanl",
    title: "Los Alamos National Laboratory",
    category: "Metrology & Calibration Laboratory Buildout",
    location: "New Mexico, USA",
    year: "2021",
    tag: "DOE / Nuclear Research",
    image: projectAtlas,
  },
  {
    id: "navair",
    title: "NAVAIR Guam Metrology & Calibration Lab",
    category: "Defense Metrology Controls & Commissioning",
    location: "Guam",
    year: "2022",
    tag: "U.S. Navy / Defense",
    image: projectVantage,
  },
  {
    id: "fermilab",
    title: "Fermilab",
    category: "Mission-Critical Laboratory Infrastructure",
    location: "Chicago Area, USA",
    year: "2020",
    tag: "National Research Facility",
    image: projectMeridian,
  },
  {
    id: "rmaf",
    title: "Royal Malaysian Air Force",
    category: "International Metrology & Calibration Lab",
    location: "Butterworth AFB, Malaysia",
    year: "2023",
    tag: "International Defense",
    image: projectForge,
  },
  {
    id: "kingsbay",
    title: "Kings Bay Submarine Metrology Lab",
    category: "Naval Precision Measurement Facility",
    location: "St. Marys, Georgia",
    year: "2021",
    tag: "U.S. Navy / Submarine Support",
    image: projectNexus,
  },
];

export default function Projects() {
  return (
    <section id="work" className="py-24 px-6 bg-background">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-24">
          <h2 className="font-display text-5xl md:text-7xl font-bold tracking-tight">Projects.</h2>
          <p className="text-muted-foreground mt-4 md:mt-0 max-w-sm">
            Mission-critical controls, metrology, and commissioning delivered across government, defense, research, and international facilities.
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

                {/* Tag badge */}
                <div className="absolute bottom-4 left-4 z-20 px-3 py-1.5 rounded-full glass-panel text-xs font-medium tracking-wide text-white/80">
                  {project.tag}
                </div>
                <div className="absolute top-4 left-4 z-20 px-3 py-1.5 rounded-full glass-panel text-xs font-medium tracking-wide text-white/60">
                  {project.location}
                </div>

                <div className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <ArrowUpRight className="w-5 h-5 text-white" />
                </div>
              </div>

              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-display text-2xl font-semibold mb-1 group-hover:text-gradient-chrome transition-colors leading-tight">{project.title}</h3>
                  <p className="text-muted-foreground text-sm mt-1">{project.category}</p>
                </div>
                <span className="text-sm font-mono text-muted-foreground mt-1 ml-4 shrink-0">{project.year}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional project mentions */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-24 pt-16 border-t border-border"
        >
          <p className="text-sm uppercase tracking-widest text-muted-foreground mb-8">Also Delivered</p>
          <div className="flex flex-wrap gap-3">
            {[
              "Redstone Arsenal Metrology Lab",
              "Fort Stewart UAV Facility",
              "Bureau of Standards — Kingston, Jamaica",
              "Hewlett-Packard Data Center, Atlanta",
              "Ohio University Campus BAS",
              "Dominican Hospital, CA",
              "MARTA Transit Facilities",
              "Monterey Municipal Facilities",
            ].map((name) => (
              <span
                key={name}
                className="px-4 py-2 rounded-full glass-panel border border-white/10 text-sm text-muted-foreground"
              >
                {name}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
