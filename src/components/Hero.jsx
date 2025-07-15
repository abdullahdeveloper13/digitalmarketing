import { useState, useEffect } from 'react'

// Custom hook for count-up animation
function useCountUp(target, duration = 2000) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    let start = 0
    const end = typeof target === 'number' ? target : parseInt(target)
    if (isNaN(end)) return
    if (start === end) return
    const increment = end / (duration / 16)
    let current = start
    const step = () => {
      current += increment
      if (current < end) {
        setCount(Math.floor(current))
        requestAnimationFrame(step)
      } else {
        setCount(end)
      }
    }
    step()
    // eslint-disable-next-line
  }, [target, duration])
  return count
}

const Hero = () => {
  const [currentText, setCurrentText] = useState(0)
  const texts = [
    'Digital Marketing',
    'Web Development',
    'Brand Strategy',
    'SEO Optimization'
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentText((prev) => (prev + 1) % texts.length)
    }, 2000)
    return () => clearInterval(interval)
  }, [texts.length])

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      })
    }
  }

  // Animated counters for stats
  const projects = useCountUp(500)
  const clients = useCountUp(50)
  const years = useCountUp(5)
  // 24/7 is not a number, so we show it as is

  return (
    <section
  id="home"
  className="min-h-screen flex items-center justify-center relative overflow-hidden pt-32 md:pt-40"
>
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary-500/20 rounded-full blur-3xl animate-bounce-slow"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary-500/20 rounded-full blur-3xl animate-bounce-slow" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-accent-500/10 rounded-full blur-3xl animate-pulse"></div>
      </div>

      {/* Grid Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      <div className="container-custom relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          {/* Main Heading */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold text-white mb-6 leading-tight">
            We Craft
            <span className="block gradient-text animate-fade-in">
              {texts[currentText]}
            </span>
            Solutions
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-white/80 mb-8 max-w-2xl mx-auto leading-relaxed">
            Transform your business with cutting-edge digital strategies that drive results. 
            We blend creativity with technology to deliver exceptional experiences.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <button 
              onClick={() => scrollToSection('contact')}
              className="btn-primary text-lg px-8 py-4 hover:scale-105 transition-transform duration-300"
            >
              Start Your Project
            </button>
            <button 
              onClick={() => scrollToSection('portfolio')}
              className="btn-secondary text-lg px-8 py-4 hover:scale-105 transition-transform duration-300"
            >
              View Our Work
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto">
            <div className="text-center animate-slide-up">
              <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">
                {projects}+
              </div>
              <div className="text-white/70 text-sm md:text-base">
                Projects Completed
              </div>
            </div>
            <div className="text-center animate-slide-up" style={{ animationDelay: '0.1s' }}>
              <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">
                {clients}+
              </div>
              <div className="text-white/70 text-sm md:text-base">
                Happy Clients
              </div>
            </div>
            <div className="text-center animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">
                {years}+
              </div>
              <div className="text-white/70 text-sm md:text-base">
                Years Experience
              </div>
            </div>
            <div className="text-center animate-slide-up" style={{ animationDelay: '0.3s' }}>
              <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">
                24/7
              </div>
              <div className="text-white/70 text-sm md:text-base">
                Support Available
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/60 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-1/4 right-10 hidden lg:block">
        <div className="glass-effect rounded-2xl p-6 w-64 animate-slide-up">
          <div className="flex items-center space-x-3 mb-3">
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-white/80 text-sm">Live Project</span>
          </div>
          <h4 className="text-white font-semibold mb-2">E-commerce Redesign</h4>
          <p className="text-white/60 text-sm">Increasing conversion rates by 40%</p>
        </div>
      </div>

      <div className="absolute bottom-1/4 left-10 hidden lg:block">
        <div className="glass-effect rounded-2xl p-6 w-64 animate-slide-up" style={{ animationDelay: '0.5s' }}>
          <div className="flex items-center space-x-3 mb-3">
            <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
            <span className="text-white/80 text-sm">Analytics</span>
          </div>
          <h4 className="text-white font-semibold mb-2">Traffic Growth</h4>
          <p className="text-white/60 text-sm">+150% increase in organic traffic</p>
        </div>
      </div>
    </section>
  )
}

export default Hero 