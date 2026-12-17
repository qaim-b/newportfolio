import BuildingNow from '@/components/BuildingNow'
import Education from '@/components/Education'
import Experience from '@/components/Experience'
import Intro from '@/components/Intro'
import News from '@/components/News'
import Projects from '@/components/Projects'
import Skills from '@/components/Skills'

export default function Home() {
  return (
    <>
      <Intro />
      <Projects />
      <BuildingNow />
      <News />
      <Experience />
      <Education />
      <Skills />
    </>
  )
}
