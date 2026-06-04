import Image from "next/image";
import Link from "next/link";

type ProjectCardProps = {
    slug : string;
    title: string;
    description: string;
    image: string;
};
export default function ProjectCard({
    slug,
    title,
    description,
    image,
}: ProjectCardProps) {
    return (
        <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 transition duration-300 hover:-translate-y-2 hover:border-white/20 hover:bg-white/10">
            <div className="absolute inset-0 bg-linier-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition"></div>
                <div className="relative mb-6 h-52 overflow-hidden rounded-2xl border border-white">
                    <Image
                        src={image}
                        alt={title}
                        fill
                        loading="eager"
                        className="object-cover transition duration-500 group-hover:scale-105"
                    />
                </div>

                <div className="relative">
                    <h3 className="text-2xl font-bold tracking-tight">{title}</h3>
                    <p className="text-white/60 mt-3 leading-relexed">{description}</p>

                    <Link href={`/projects/${slug}`} className="mt-6 inline-block rounded-xl bg-white px-5 py-2 font-semibold text-black transition hover:opacity-80">View Project</Link>
                </div>
        </div>
    );
}