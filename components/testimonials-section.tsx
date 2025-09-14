"use client"

import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight, Play, Pause } from "lucide-react"

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)
  const [isTransitioning, setIsTransitioning] = useState(false)

  const testimonials = [
    {
      quote:
        "As a growing firm, we needed a technology partner who was both agile and strategic. Invarsys didn't just build our custom practice management software; they provided invaluable insights that have streamlined our entire operation.",
      author: "Jack Lee, Director Software Engineering",
      company: "KLOWEN",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
      rating: 5,
      metrics: "40% efficiency increase",
    },
    {
      quote:
        "The AI-powered analytics platform transformed how we understand our customers. We've seen a 40% increase in customer retention since implementing their solution.",
      author: "Sarah Chen, VP of Operations",
      company: "DOORDASH",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face",
      rating: 5,
      metrics: "40% retention boost",
    },
    {
      quote:
        "Their custom ERP solution didn't just meet our needs—it anticipated them. The intelligent automation has saved us countless hours every week.",
      author: "Michael Rodriguez, CTO",
      company: "ZSCALER",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
      rating: 5,
      metrics: "60% time savings",
    },
    {
      quote:
        "The machine learning models they developed have revolutionized our predictive capabilities. We're now able to forecast market trends with unprecedented accuracy.",
      author: "Dr. Emily Watson, Head of Data Science",
      company: "MICROSOFT",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
      rating: 5,
      metrics: "95% prediction accuracy",
    },
  ]

  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      setIsTransitioning(true)
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % testimonials.length)
        setIsTransitioning(false)
      }, 150)
    }, 6000)

    return () => clearInterval(interval)
  }, [isAutoPlaying, testimonials.length])

  const nextTestimonial = () => {
    setIsTransitioning(true)
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
      setIsTransitioning(false)
    }, 150)
    setIsAutoPlaying(false)
  }

  const prevTestimonial = () => {
    setIsTransitioning(true)
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
      setIsTransitioning(false)
    }, 150)
    setIsAutoPlaying(false)
  }

  const goToTestimonial = (index: number) => {
    if (index === currentIndex) return
    setIsTransitioning(true)
    setTimeout(() => {
      setCurrentIndex(index)
      setIsTransitioning(false)
    }, 150)
    setIsAutoPlaying(false)
  }

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900/80 via-slate-950 to-navy-900/50"></div>
      <div className="absolute top-20 left-10 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-80 h-80 bg-orange-500/5 rounded-full blur-3xl animate-pulse delay-1000"></div>

      {/* Floating testimonial cards in background */}
      <div className="absolute inset-0 overflow-hidden opacity-5">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute w-32 h-20 bg-orange-500/20 rounded-lg animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 10}s`,
              animationDuration: `${8 + Math.random() * 4}s`,
            }}
          ></div>
        ))}
      </div>

      <div className="container mx-auto relative z-10">
        <div className="text-center mb-20">
          <div className="inline-block bg-gradient-to-r from-orange-500/20 to-orange-600/20 text-orange-400 px-8 py-4 rounded-full text-sm font-medium mb-8 border border-orange-500/20 backdrop-blur-sm">
            TESTIMONIALS
          </div>
          <h2 className="text-4xl sm:text-6xl font-bold text-balance mb-8">What Our Clients Say</h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Real stories from real clients who've transformed their businesses with our AI solutions
          </p>
        </div>

        <div className="max-w-6xl mx-auto relative">
          <div className="overflow-hidden rounded-3xl">
            <div
              className={`flex transition-all duration-700 ease-in-out ${isTransitioning ? "opacity-50 scale-95" : "opacity-100 scale-100"}`}
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {testimonials.map((testimonial, index) => (
                <div key={index} className="w-full flex-shrink-0 px-6">
                  <div className="bg-gradient-to-br from-slate-800/90 to-slate-900/90 p-8 lg:p-16 rounded-3xl border border-slate-700/50 backdrop-blur-sm shadow-2xl relative overflow-hidden">
                    {/* Decorative elements */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-orange-500/10 to-transparent rounded-full blur-2xl"></div>
                    <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-orange-500/5 to-transparent rounded-full blur-xl"></div>

                    <div className="flex flex-col lg:flex-row items-start gap-12 relative z-10">
                      <div className="flex-shrink-0 text-center lg:text-left">
                        <div className="relative inline-block">
                          <img
                            src={testimonial.avatar || "/placeholder.svg"}
                            alt={testimonial.author}
                            className="w-24 h-24 rounded-full border-4 border-orange-500/30 shadow-xl"
                          />
                          <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center border-2 border-slate-900">
                            <span className="text-white text-xs font-bold">✓</span>
                          </div>
                        </div>
                        <div className="mt-6 lg:hidden">
                          <div className="font-bold text-white text-xl mb-1">{testimonial.author}</div>
                          <div className="text-orange-400 text-sm font-medium mb-2">{testimonial.company}</div>
                          <div className="text-xs text-gray-400 bg-slate-800/50 px-3 py-1 rounded-full inline-block">
                            {testimonial.metrics}
                          </div>
                        </div>
                      </div>

                      <div className="flex-1">
                        <div className="flex items-center mb-6">
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <div key={i} className="w-6 h-6 text-orange-400 mr-1">
                              ★
                            </div>
                          ))}
                        </div>

                        <div className="text-8xl text-orange-500/20 mb-6 font-serif leading-none">"</div>
                        <p className="text-xl lg:text-2xl text-gray-200 mb-8 leading-relaxed font-light relative z-10">
                          {testimonial.quote}
                        </p>

                        <div className="hidden lg:block">
                          <div className="font-bold text-white text-xl mb-2">{testimonial.author}</div>
                          <div className="text-orange-400 text-base font-medium mb-3">{testimonial.company}</div>
                          <div className="text-sm text-gray-400 bg-slate-800/50 px-4 py-2 rounded-full inline-block">
                            {testimonial.metrics}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-center mt-16 gap-12">
            <button
              onClick={prevTestimonial}
              className="group p-4 rounded-full bg-slate-800/80 border border-slate-700 hover:border-orange-500/50 hover:bg-orange-500/10 transition-all duration-300 backdrop-blur-sm shadow-lg hover:shadow-orange-500/20"
            >
              <ChevronLeft className="w-6 h-6 text-gray-400 group-hover:text-orange-400 transition-colors" />
            </button>

            <div className="flex items-center space-x-4">
              {testimonials.map((_, index) => (
                <button key={index} onClick={() => goToTestimonial(index)} className="relative group">
                  <div
                    className={`w-4 h-4 rounded-full transition-all duration-300 ${
                      index === currentIndex
                        ? "bg-orange-500 scale-125 shadow-lg shadow-orange-500/50"
                        : "bg-gray-600 hover:bg-gray-500 hover:scale-110"
                    }`}
                  ></div>
                  {index === currentIndex && isAutoPlaying && (
                    <div className="absolute inset-0 w-4 h-4 rounded-full border-2 border-orange-400 animate-ping"></div>
                  )}
                </button>
              ))}
            </div>

            <button
              onClick={nextTestimonial}
              className="group p-4 rounded-full bg-slate-800/80 border border-slate-700 hover:border-orange-500/50 hover:bg-orange-500/10 transition-all duration-300 backdrop-blur-sm shadow-lg hover:shadow-orange-500/20"
            >
              <ChevronRight className="w-6 h-6 text-gray-400 group-hover:text-orange-400 transition-colors" />
            </button>
          </div>

          <div className="text-center mt-8">
            <button
              onClick={() => setIsAutoPlaying(!isAutoPlaying)}
              className="inline-flex items-center gap-3 text-sm text-gray-500 hover:text-orange-400 transition-colors bg-slate-800/50 px-6 py-3 rounded-full border border-slate-700/50 hover:border-orange-500/30 backdrop-blur-sm"
            >
              {isAutoPlaying ? (
                <>
                  <Pause size={16} />
                  Pause Auto-play
                </>
              ) : (
                <>
                  <Play size={16} />
                  Resume Auto-play
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-30px) rotate(5deg); }
        }
        
        .animate-float {
          animation: float 12s ease-in-out infinite;
        }
      `}</style>
    </section>
  )
}
