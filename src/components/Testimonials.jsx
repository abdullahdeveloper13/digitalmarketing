import { useState, useEffect } from 'react'

const Testimonials = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0)

  const testimonials = [
    {
      id: 1,
      name: 'Sophia Turner',
      role: 'COO, BluePeak Media',
      image: '/testimonial-sophia.jpg',
      rating: 5,
      text: 'DigitalCraft provided us with a seamless digital transformation. Their expertise in marketing and design is unmatched.',
      company: 'BluePeak Media',
      results: ['200% increase in engagement', 'Brand refresh', 'Outstanding support']
    },
    {
      id: 2,
      name: 'Jackson Lee',
      role: 'Head of Growth, FinEdge',
      image: '/testimonial-jackson.jpg',
      rating: 5,
      text: 'The team at DigitalCraft exceeded our expectations. Our new website is fast, beautiful, and converts better than ever.',
      company: 'FinEdge',
      results: ['Faster website', 'Higher conversion rate', 'Modern design']
    },
    {
      id: 3,
      name: 'Priya Patel',
      role: 'Marketing Manager, GreenLeaf',
      image: '/testimonial-priya.jpg',
      rating: 5,
      text: 'We loved working with DigitalCraft. Their creative ideas and technical skills helped us reach new audiences.',
      company: 'GreenLeaf',
      results: ['Expanded audience', 'Creative campaigns', 'Great collaboration']
    }
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [testimonials.length])

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <svg
        key={index}
        className={`w-5 h-5 ${index < rating ? 'text-yellow-400' : 'text-gray-600'}`}
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ))
  }

  return (
    <section id="testimonials" className="section-padding relative">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
            Client <span className="gradient-text">Testimonials</span>
          </h2>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">
            Don't just take our word for it. Here's what our clients have to say about their experience with us.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="glass-effect rounded-2xl p-8 md:p-12">
            <div className="text-center animate-fade-in">
              <div className="flex justify-center mb-6">
                {renderStars(testimonials[currentTestimonial].rating)}
              </div>

              <blockquote className="text-xl md:text-2xl text-white/90 leading-relaxed mb-8 italic">
                "{testimonials[currentTestimonial].text}"
              </blockquote>

              <div className="flex items-center justify-center space-x-4 mb-8">
                <div className="w-16 h-16 rounded-full overflow-hidden">
                  <img
                    src={testimonials[currentTestimonial].image}
                    alt={testimonials[currentTestimonial].name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="text-left">
                  <h4 className="text-lg font-semibold text-white">
                    {testimonials[currentTestimonial].name}
                  </h4>
                  <p className="text-primary-400 text-sm">
                    {testimonials[currentTestimonial].role}
                  </p>
                  <p className="text-white/60 text-sm">
                    {testimonials[currentTestimonial].company}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {testimonials[currentTestimonial].results.map((result, index) => (
                  <div key={index} className="bg-white/5 rounded-lg p-4">
                    <div className="text-primary-400 text-sm font-medium">
                      {result}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-center space-x-2 mt-8">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentTestimonial
                      ? 'bg-gradient-to-r from-primary-500 to-secondary-500'
                      : 'bg-white/30 hover:bg-white/50'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { number: '98%', label: 'Client Satisfaction' },
            { number: '4.9/5', label: 'Average Rating' },
            { number: '150+', label: 'Happy Clients' },
            { number: '500+', label: 'Projects Delivered' }
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">
                {stat.number}
              </div>
              <div className="text-white/70">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute top-1/4 right-10 w-32 h-32 bg-primary-500/10 rounded-full blur-2xl"></div>
      <div className="absolute bottom-1/4 left-10 w-40 h-40 bg-secondary-500/10 rounded-full blur-2xl"></div>
    </section>
  )
}

export default Testimonials 