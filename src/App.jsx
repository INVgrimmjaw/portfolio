import Navbar from "./components/Navbar"
import FeaturedProjects from "./components/FeaturedProjects"
import Skills from "./components/Skills"

export default function App() {
  return (
    <div
      className="
        min-h-screen
        bg-[url('/background.jpg')]
        bg-cover
        bg-center
        bg-no-repeat
      "
    >
      <Navbar />

      <main className="max-w-7xl mx-auto px-6 pt-24 pb-6 space-y-8">
        <FeaturedProjects />
        <Skills />
      </main>
    </div>
  )
}
