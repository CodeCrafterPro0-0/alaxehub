export default function Hero() {
    return (
        <section className="mx-auto flex min-h-[80vh] max-w-7xl flex-col items-center justify-center text-center px-6">
            <p className="mb-6 text-sm uppercase tracking-[0.4em] text-white/40">Personal Project Platform</p>
            <h2 className="text=5xl md:text=7xl font-extrabold max-w-5xl leading=tight">Discover My Web Projects</h2>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-white/60">A collaction of my websites, experiments, tools and creative projects.</p>

            <div className="mt-10 flex flex-wrap justify-center gap-4">
            <button className="rounded-2xl bg-white px-7 py-4 font-semibold text-black transition hover:opacity-80">Explore Projects</button>
            <button className="rounded-2xl border-white/10 px-7 py-4 transition hover:bg-white/10">About Me</button>
            </div>
        </section>
    )
}