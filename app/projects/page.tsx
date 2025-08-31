import Projects from '@/components/Projects'
import Navigation from '@/components/Navigation'
import Settings from '@/components/Settings'

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
      <Navigation />
      <Projects />
      <Settings />
    </main>
  )
}
