import Hero from './components/Hero'
import Trust from './components/Trust'
import Features from './components/Features'
import Cases from './components/Cases'
import Testimonials from './components/Testimonials'
import ContactForm from './components/ContactForm'

export default function App() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <main>
        <header className="section-shell pt-6">
          <div className="flex items-center justify-between rounded-full border border-slate-200 bg-white px-4 py-3">
            <div className="flex items-center gap-3">
              <div className="h-3 w-3 rounded-full bg-accent" />
              <span className="text-sm font-semibold text-ink">Merch Sales Platform</span>
            </div>
            <a href="#contact" className="pill hidden sm:inline-flex">
              Запросить доступ
            </a>
          </div>
        </header>

        <Hero />
        <Trust />
        <Features />
        <Cases />
        <Testimonials />
        <ContactForm />
      </main>
    </div>
  )
}
