"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles, TrendingUp, Users } from "lucide-react"

export function AboutSection() {
  const [visibleItems, setVisibleItems] = useState<number[]>([])
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number.parseInt(entry.target.getAttribute("data-index") || "0")
            setVisibleItems((prev) => [...prev, index])
          }
        })
      },
      { threshold: 0.2, rootMargin: "50px" },
    )

    const items = sectionRef.current?.querySelectorAll("[data-index]")
    items?.forEach((item) => observer.observe(item))

    return () => observer.disconnect()
  }, [])

  const features = [
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Turning Data into Decisions",
      description:
        "Raw data is useless without meaning. We help uncover the real insights hidden inside so you can act with confidence.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=400&fit=crop&crop=center",
      gradient: "from-blue-500/20 to-cyan-500/20",
      iconGradient: "from-blue-500 to-cyan-500",
      stats: "98.7% Accuracy",
    },
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: "Smarter AI, Better Results",
      description:
        "AI is built into everything we do from predicting what's next to automating the routine, so your business runs smoothly.",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=500&h=400&fit=crop&crop=center",
      gradient: "from-orange-500/20 to-red-500/20",
      iconGradient: "from-orange-500 to-red-500",
      stats: "$250M+ Managed",
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Your Extended Partner",
      description:
        "We don't just hand over code we roll up our sleeves and work alongside you, like part of your own team.",
      image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=500&h=400&fit=crop&crop=center",
      gradient: "from-green-500/20 to-emerald-500/20",
      iconGradient: "from-green-500 to-emerald-500",
      stats: "120+ Projects",
    },
  ]

  return (
    <section ref={sectionRef} className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-10 sm:top-20 left-5 sm:left-10 w-32 sm:w-64 h-32 sm:h-64 bg-orange-500/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 sm:bottom-20 right-5 sm:right-10 w-40 sm:w-80 h-40 sm:h-80 bg-blue-500/3 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-orange-500/2 to-blue-500/2 rounded-full blur-3xl animate-pulse delay-500"></div>
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-orange-500/20 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`,
            }}
          ></div>
        ))}
      </div>

      <div className="container mx-auto relative z-10">
        <div className="text-center mb-12 sm:mb-16 lg:mb-20">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-500/20 to-orange-600/20 text-orange-400 px-4 sm:px-6 py-2 sm:py-3 rounded-full text-sm font-medium mb-4 sm:mb-6 border border-orange-500/20 backdrop-blur-sm">
            <Sparkles className="w-4 h-4" />
            ABOUT US
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-balance mb-4 sm:mb-6 bg-gradient-to-r from-white via-gray-100 to-gray-300 bg-clip-text text-transparent">
            Intelligence That Scales with Your Business
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 max-w-2xl lg:max-w-3xl mx-auto text-balance leading-relaxed mb-6 sm:mb-8">
            Empower your business with cutting-edge AI technology that transforms raw data into actionable insights.
          </p>
          <Button className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-6 sm:px-8 py-2 sm:py-3 rounded-full font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-orange-500/25 border-0">
            Discover Our Solutions
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-12">
          {features.map((feature, index) => (
            <div
              key={index}
              data-index={index}
              className={`group relative bg-gradient-to-br from-slate-800/40 to-slate-900/60 backdrop-blur-sm border border-slate-700/50 rounded-2xl sm:rounded-3xl p-6 sm:p-8 hover:border-orange-500/30 transition-all duration-700 hover:scale-105 hover:shadow-2xl hover:shadow-orange-500/10 transform ${
                visibleItems.includes(index) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
              }`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl sm:rounded-3xl`}
              ></div>

              <div className="relative z-10">
                <div
                  className={`w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br ${feature.iconGradient} rounded-2xl flex items-center justify-center text-white mb-6 sm:mb-8 group-hover:scale-110 transition-transform duration-300 shadow-lg`}
                >
                  {feature.icon}
                </div>

                <div className="relative mb-6 sm:mb-8 overflow-hidden rounded-xl sm:rounded-2xl group-hover:scale-105 transition-transform duration-500">
                  <div className="aspect-video relative">
                    <img
                      src={feature.image || "/placeholder.svg"}
                      alt={feature.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent"></div>

                    <div className="absolute bottom-3 left-3 bg-white/10 backdrop-blur-sm rounded-lg px-3 py-1 border border-white/20">
                      <span className="text-white text-sm font-medium">{feature.stats}</span>
                    </div>
                  </div>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 group-hover:text-orange-400 transition-colors duration-300 text-balance">
                  {feature.title}
                </h3>
                <p className="text-gray-300 group-hover:text-gray-200 transition-colors duration-300 leading-relaxed text-base sm:text-lg mb-6">
                  {feature.description}
                </p>

                <Button
                  variant="ghost"
                  className="w-full bg-gradient-to-r from-orange-500/10 to-orange-600/10 hover:from-orange-500/20 hover:to-orange-600/20 text-orange-400 hover:text-orange-300 border border-orange-500/20 hover:border-orange-500/40 rounded-xl transition-all duration-300"
                >
                  Learn More
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>

                <div className="mt-6 w-12 h-1 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
