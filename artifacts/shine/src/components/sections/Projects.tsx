import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import projectAura from "@/assets/project-aura.png";
import projectVessel from "@/assets/project-vessel.png";
import projectEcho from "@/assets/project-echo.png";
import projectPrism from "@/assets/project-prism.png";
import projectLumina from "@/assets/project-lumina.png";

const projects = [
  {
    id: "aura",
    title: "Aura",
    category: "Spatial Installation",
    year: "2024",
    image: projectAura,
  },
  {
    id: "vessel",
    title: "Vessel",
    category: "Ceramic Arts & Branding",
    year: "2023",
    image: projectVessel,
  },
  {
    id: "echo",
    title: "Echo",
    category: "Architectural Design",
    year: "2024",
    image: projectEcho,
  },
  {
    id: "prism",
    title: "Prism",
    category: "Editorial Publication",
    year: "2023",
    image: projectPrism,
  },
  {
    id: "lumina",
    title: "Lumina",
    category: "Industrial Design",
    year: "2024",
    image: projectLumina,
  }
];

export default function Projects() {
  return (
    <section id="work" className="py-24 px-6 bg-background">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-24">
          <h2 className="font-display text-5xl md:text-7xl font-bold tracking-tight">Archive.</h2>
          <p className="text-muted-foreground mt-4 md:mt-0 max-w-sm">A selection of curated projects that define the Shine standard.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-16 md:gap-y-32">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: (index % 2) * 0.2 }}
              className={`group cursor-pointer ${index % 2 === 1 ? 'md:mt-32' : ''}`}
            >
              <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-card hover-glow mb-6">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
                <motion.img 
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.7, ease: "easeOut" }}
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
                
                <div className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <ArrowUpRight className="w-5 h-5 text-white" />
                </div>
              </div>
              
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-display text-3xl font-semibold mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
                  <p className="text-muted-foreground">{project.category}</p>
                </div>
                <span className="text-sm font-mono text-muted-foreground">{project.year}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
