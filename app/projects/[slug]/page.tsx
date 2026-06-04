import { projects } from "@/data/projects";
import Image from "next/image";
import Link from "next/link";
import ReviewForm from "@/components/reviews/ReviewForm";
import ReviewList from "@/components/reviews/ReviewsList";

type ProjectPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function ProjectPage({
  params,
}: ProjectPageProps) {

  const { slug } = await params;

  const project = projects.find(
    (p) => p.slug === slug
  );

  if (!project) {
    return <div>Project not found.</div>;
  }

  return (
    <main className="min-h-screen bg-[#0f0f0f] px-6 py-20 text-white">

      <div className="mx-auto max-w-5xl">

        <Link href="/" className="mb-8 inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-white/70 transition hover:bg-white/10 hover:text-white"> Back to Projects</Link>

        <Image
          src={project.image}
          alt={project.title}
          width={1200}
          height={700}
          loading="eager"
          className="h-[400px] w-full rounded-3xl border border-white/10 object-cover"
        />

        <h1 className="mt-8 text-4xl md:text-6xl font-extrabold">
          {project.title}
        </h1>

        <p className="mt-6 text-lg leading-relaxed text-white/60">
          {project.description}
        </p>

        <div className="mt-8 grid grid-cols-3 gap-4">

          <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-center">
            <p className="text-sm text-white/50">Status</p>
            <p className="mt-1 font-semibold">{project.status}</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-center">
            <p className="text-sm text-white/50">category</p>
            <p className="mt-1 font-semibold">{project.category}</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-center">
            <p className="text-sm text-white/50">Year</p>
            <p className="mt-1 font-semibold">{project.year}</p>
          </div>
        </div>

          <a href={project.liveUrl}
             target="_blank"
             rel="noopener noreferrer"
             className="mt-8 inline-flex rounded-2xl bg-white px-6 py-4 font-semibold text-black transition hover:opacity-80">🚀 Visit Website</a>


        <div className="mt-8 flex flex-wrap gap-3">

          {project.tech.map((item) => (
            <span
              key={item}
              className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm"
            >
              {item}
            </span>
          ))}

        </div>

      </div>

      <ReviewList slug={project.slug}/>
      <ReviewForm slug={project.slug}/>

    </main>
  );
}