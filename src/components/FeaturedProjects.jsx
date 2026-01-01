const projects = [
  {
    title: "Data Compression and Decompression Portal",
    tags: "React, Node.js, Express, Huffman, RLE, LZ77",
    img: "/compression.jpg",
    link: "https://github.com/INVgrimmjaw/file-compressor",
  },
  {
    title: "AI-Powered Resume & Job Matcher",
    tags: "React, Node.js, OpenAI, NLP",
    img: "/resume.png",
    link: "https://github.com/INVgrimmjaw/Ai-powered-resume-and-job-matcher",
  },
  {
    title: "Rubik’s Cube Solver",
    tags: "C++, Algorithms, CFOP",
    img: "/cube.jpg",
    link: "https://github.com/INVgrimmjaw/CFOP-Rubik-s-Cube-Solver",
  },
  {
    title: "Uncharted Survival (Unity Game)",
    tags: "Unity, C#, ShaderLab",
    img: "/game.png",
    link: "https://github.com/INVgrimmjaw/uncharted-survival-8",
  },
]

export default function FeaturedProjects() {
  return (
    <section>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {projects.map((p, i) => (
          <div
            key={i}
            onClick={() =>
              window.open(p.link, "_blank", "noopener,noreferrer")
            }
            className="group rounded-2xl overflow-hidden border border-white/10
                       transition-all hover:-translate-y-2 cursor-pointer"
          >
            {/* IMAGE HEADER */}
            <div className="relative h-36 bg-zinc-900">
              <img
                src={p.img}
                alt={p.title}
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>

            {/* CONTENT */}
            <div
              className="
                bg-black/80 p-4 h-24 flex flex-col justify-center
                transition-colors duration-200
                group-hover:bg-zinc-300
              "
            >
              <h3
                className="
                  font-semibold text-gray-300 text-base mb-1
                  transition-colors duration-200
                  group-hover:text-black
                "
              >
                {p.title}
              </h3>

              <p
                className="
                  text-xs text-gray-400 leading-relaxed
                  transition-colors duration-200
                  group-hover:text-gray-700
                "
              >
                {p.tags}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
