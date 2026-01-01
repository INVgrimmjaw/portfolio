import { useState, useRef, useEffect } from "react"

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const dropdownRef = useRef(null)
  const buttonRef = useRef(null)

  useEffect(() => {
    function handleClickOutside(e) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target) &&
        buttonRef.current &&
        !buttonRef.current.contains(e.target)
      ) {
        setOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  return (
    <>
      {/* NAVBAR */}
      <nav className="fixed top-0 w-full bg-black/70 border-b border-white/10 z-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-start py-4 group">
            {/* NAME + EXPANDING ABOUT */}
            <div>
              <h1 className="font-semibold text-lg cursor-default">
                Ashwini Anand
              </h1>

              <p
                className="
                  mt-2 text-xs text-gray-300 leading-relaxed
                  max-h-0 opacity-0
                  transition-all duration-300
                  group-hover:max-h-40 group-hover:opacity-100
                "
              >
                I’m a software developer with a strong focus on building performant,
                user-centric web applications and solving algorithmic problems. I
                enjoy working across the stack, designing clean interfaces, and
                implementing efficient backend systems. I’m particularly
                interested in systems, problem-solving, and building projects that
                blend solid engineering with thoughtful UI.
              </p>
            </div>

            {/* CONTACT BUTTON */}
            <button
              ref={buttonRef}
              onClick={() => setOpen(!open)}
              className="
                bg-accent text-black px-4 py-2 rounded-md
                text-sm font-medium whitespace-nowrap
                flex items-center gap-2
              "
            >
              Contact Me
              <span className="text-lg leading-none">▾</span>
            </button>
          </div>
        </div>
      </nav>

      {/* CONTACT DROPDOWN */}
      {open && (
        <div
          ref={dropdownRef}
          className="
            fixed top-[72px] right-6
            w-64 rounded-xl
            bg-card/70 border border-white/10 shadow-lg
            p-4 space-y-3 text-sm
            z-50
          "
        >
          <div className="flex items-center gap-2 text-gray-300">
            <span>📞</span>
            <span>+91 62873 88944</span>
          </div>

          <div className="flex items-center gap-2">
            <img src="/email.jpg" alt="Email" className="w-4 h-4" />
            <a
              href="mailto:ashwini_a@ee.iitr.ac.in"
              className="text-gray-300 hover:text-white"
            >
              ashwini_a@ee.iitr.ac.in
            </a>
          </div>

          <div className="flex items-center gap-2">
            <img src="/linkedin.png" alt="LinkedIn" className="w-4 h-4" />
            <a
              href="https://linkedin.com/in/ashwini-anand-841869295"
              target="_blank"
              rel="noreferrer"
              className="text-gray-300 hover:text-white"
            >
              LinkedIn
            </a>
          </div>

          <div className="flex items-center gap-2">
            <img src="/github.png" alt="GitHub" className="w-4 h-4 invert" />
            <a
              href="https://github.com/INVgrimmjaw"
              target="_blank"
              rel="noreferrer"
              className="text-gray-300 hover:text-white"
            >
              GitHub
            </a>
          </div>
        </div>
      )}
    </>
  )
}
