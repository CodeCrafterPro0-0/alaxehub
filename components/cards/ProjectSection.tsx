import ProjectCard from "@/components/cards/ProjectCard";
import { projects } from "@/data/projects";

export default function ProjectsSection() {
    return (
        <section className="mx-auto max-w-7xl px-6 pb-32">

            <div className="mb-12">
                <p className="text-white/50 uppercase tracking-[0.3em] text-sm mb-3">Showcase</p>

                <h2 className="text-5xl font-extrabold">Featured Projects</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map((project) => (
                    <ProjectCard 
                        slug={project.slug}
                        key={project.id}
                        title={project.title}
                        description={project.description}
                        image={project.image}/>
                ))}
            </div>
        </section>
    )
}