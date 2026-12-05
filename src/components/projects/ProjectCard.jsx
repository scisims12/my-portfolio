import { useSelector } from "react-redux";
import { motion } from "framer-motion";

function ProjectCard({ project, index }) {
  const { themeColors: t } = useSelector(state => state.themeReducer);
  const linkClass = "inline-flex items-center justify-center min-h-11 px-4 py-2 rounded-xl text-sm font-semibold border transition-opacity hover:opacity-80";
  return (
    <motion.article initial={{opacity:0,y:16}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:0.35}}
      className="grid lg:grid-cols-2 items-center gap-5 md:gap-9 rounded-3xl border p-4 sm:p-7 lg:p-9"
      style={{backgroundColor:t.cardBg,borderColor:t.border,borderTopColor:project.projectColor,borderTopWidth:3}}>
      <a href={project.liveDemo} className={`block overflow-hidden rounded-2xl ${index%2 ? "lg:order-2" : ""}`} aria-label={project.title+" case study"}>
        <img src={project.image} alt={project.title+" — "+project.subtitle} loading="lazy" decoding="async" className="block w-full aspect-[40/21] object-contain rounded-2xl" style={{backgroundColor:t.bg}} />
      </a>
      <div className="min-w-0" style={{color:t.text}}>
        <p className="text-xs font-bold tracking-widest uppercase mb-2" style={{color:t.summeryText}}>Featured project / {String(index+1).padStart(2,"0")}</p>
        <h3 className="font-bold text-2xl sm:text-3xl md:text-4xl">{project.title}</h3>
        <p className="mt-2 font-medium" style={{color:t.summeryText}}>{project.subtitle}</p>
        <p className="mt-4 text-sm sm:text-base leading-relaxed" style={{color:t.summeryText}}>{project.description}</p>
        <ul className="flex flex-wrap gap-2 mt-4">{project.tags.map(tag=><li key={tag} className="rounded-full border px-3 py-1 text-xs" style={{borderColor:t.border}}>{tag}</li>)}</ul>
        <div className="flex flex-wrap gap-2 mt-6">
          <a href={project.liveDemo} className={linkClass} style={{backgroundColor:t.text,color:t.bg,borderColor:t.text}}>Case Study →</a>
          {project.website && <a href={project.website} target="_blank" rel="noreferrer" className={linkClass} style={{borderColor:project.projectColor,color:t.text}}>Live Website ↗</a>}
          {project.githubRepo && <a href={project.githubRepo} target="_blank" rel="noreferrer" className={linkClass} style={{borderColor:t.border,color:t.text}}>Source Code ↗</a>}
        </div>
      </div>
    </motion.article>
  );
}
export default ProjectCard;
