import Education from '@/components/Education'
import Experience from '@/components/Experience'
import Extracurricular from '@/components/Extracurricular'
import Intro from '@/components/Intro'
import Projects from '@/components/Projects'
import Skills from '@/components/Skills'

export default function Home() {
  return (
    <>
      <Intro />
      <Projects />
      <Experience />
      <Education />
      <Extracurricular />
      <Skills />
    </>
  )
}
