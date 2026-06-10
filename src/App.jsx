import { Navbar } from './components/navbar'
import Hero from './components/hero'
import { ProjectGrid } from './components/project'
import { SkillGrid } from './components/skill'
import { ContactForm } from './components/contact'
import './index.css'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-gray-100 to-gray-50">
      {/* Navigation */}
      <Navbar />

      {/* Hero Section */}
      <Hero />

      {/* Projects Section */}
      <ProjectGrid />

      {/* Skills Section */}
      <SkillGrid />

      {/* Contact Section */}
      <ContactForm />

      {/* Footer */}
      <footer className="max-w-5xl mx-auto my-12 px-4 py-8 border-t border-gray-200">
        <div className="text-center text-gray-600 text-sm">
          <p className="mb-2">Built with React & Tailwind CSS • Neumorphic Design</p>
          <p>© 2026 Brijendra | DevOps & Cloud Enthusiast</p>
        </div>
      </footer>
    </div>
  )
}

export default App

