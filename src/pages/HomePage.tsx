import About from "../components/About"
import Contact from "../components/Contact"
import Hero from "../components/Hero"
import ProjectsSection from "../components/Projects"
import StackTags from "../components/StackTags"
import StatusPanel from "../components/StatusPanel"
import Timeline from "../components/Timeline"

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatusPanel />
      <About />
      <ProjectsSection />
      <Timeline />
      <StackTags />
      <Contact />
    </>
  )
}
