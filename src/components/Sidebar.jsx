const moreProjects = [
  { name: "Ez Clothing", tech: "Next.js 13, Drizzle, PostgreSQL, Docker" },
  { name: "Ethereum Lottery", tech: "Solidity, Ethers, Hardhat, Chai" },
  { name: "File Sharing App", tech: "Node Js, Express, Web Sockets" },
  { name: "Snake Game", tech: "Next.js 13, Tailwind CSS, Typescript" },
]

export default function Sidebar() {
  return (
    <aside className="bg-[#0a0a0a] rounded-2xl p-6 border border-white/5">
      <h3 className="font-bold text-lg mb-6">More projects</h3>

      <ul className="space-y-4">
        {moreProjects.map((project) => (
          <li
            key={project.name}
            className="
              group cursor-pointer
              rounded-xl p-2
              transition-colors duration-200
              hover:bg-zinc-300
            "
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                {/* Folder Icon */}
                <div
                  className="
                    w-10 h-10 rounded-xl
                    bg-zinc-900 border border-white/5
                    flex items-center justify-center text-xl
                    transition-colors duration-200
                    group-hover:bg-zinc-200
                  "
                >
                  📁
                </div>

                {/* Text */}
                <div>
                  <h4
                    className="
                      text-sm font-bold text-gray-200
                      transition-colors duration-200
                      group-hover:text-black
                    "
                  >
                    {project.name}
                  </h4>
                  <p
                    className="
                      text-[10px] text-gray-500 truncate w-32
                      transition-colors duration-200
                      group-hover:text-gray-700
                    "
                  >
                    {project.tech}
                  </p>
                </div>
              </div>

              {/* Arrow */}
              <span
                className="
                  text-gray-700
                  transition-colors duration-200
                  group-hover:text-gray-900
                "
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  fill="currentColor"
                  viewBox="0 0 16 16"
                >
                  <path d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708z" />
                </svg>
              </span>
            </div>
          </li>
        ))}
      </ul>
    </aside>
  )
}
