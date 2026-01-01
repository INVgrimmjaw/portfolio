const skills = {
  Frontend: ["HTML", "CSS", "Tailwind", "JavaScript", "TypeScript", "React Js", "Next Js"],
  Backend: ["Node Js", "Express Js", "Multer", "File Handling"],
  Databse: ["MySQL", "MongoDB", "PostgreSQL", "Redis"],
  "Game Development": ["C#", "Unity", "HLSL", "Unity Asset & Scene Management"],
}

export default function Skills() {
  return (
    <section>
      <h2 className="text-xl font-bold mb-5">What I know</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {Object.entries(skills).map(([category, items]) => (
          <div
            key={category}
            className="
              group
              bg-[#0a0a0a] rounded-2xl p-4 border border-white/5
              transition-colors duration-200
              hover:bg-zinc-300
            "
          >
            <h3
              className="
                text-gray-400 font-semibold mb-5 text-sm
                transition-colors duration-200
                group-hover:text-black
              "
            >
              {category}
            </h3>

            <div className="flex flex-wrap gap-2">
              {items.map((skill) => (
                <span
                  key={skill}
                  className="
                    text-[10px] px-2.5 py-1 rounded-md
                    bg-blue-500/5 border border-blue-500/30
                    text-blue-300 font-medium
                    transition-colors duration-200
                    group-hover:bg-zinc-300
                    group-hover:border-zinc-900
                    group-hover:text-zinc-800
                  "
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
