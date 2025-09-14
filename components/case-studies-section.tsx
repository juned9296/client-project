"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight, ExternalLink, CheckCircle } from "lucide-react"

export function CaseStudiesSection() {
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
      { threshold: 0.1, rootMargin: "50px" },
    )

    const items = sectionRef.current?.querySelectorAll("[data-index]")
    items?.forEach((item) => observer.observe(item))

    return () => observer.disconnect()
  }, [])

  const caseStudies = [
    {
      category: "PROTECTION",
      title: "AI-Powered BI Chatbots",
      description:
        "Harness state of the art chatbots that transform scattered data into real-time, actionable insight securely and at speed.",
      features: [
        "Requirement driven design: custom chatbots built around your specific data sources",
        "End-to-end preprocessing: noise removed, quality checked, insights refined",
        "Lightning-fast retrieval: advanced vector search and reranking deliver near instant answers",
      ],
      image: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=600&h=400&fit=crop&crop=center",
      gradient: "from-blue-500/20 to-cyan-500/20",
      categoryGradient: "from-blue-500 to-cyan-500",
      stats: { metric: "Response Time", value: "< 2s" },
    },
    {
      category: "SOLUTIONS",
      title: "Custom ERP That Fits Your Workflow",
      description: "Unlock end-to-end efficiency with an ERP platform engineered around the way you already work.",
      features: [
        "Tailor made architecture: maps perfectly to your unique principles and processes",
        "Unified operations: invoicing, billing, shipping & inventory managed in one place",
        "Cross department integration: live data flows eliminate silos and duplicate entry",
      ],
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop&crop=center",
      gradient: "from-orange-500/20 to-red-500/20",
      categoryGradient: "from-orange-500 to-red-500",
      stats: { metric: "Efficiency Gain", value: "+45%" },
    },
    {
      category: "SERVICES",
      title: "Next-Gen Orthodontics by Invarsys",
      description:
        "Experience precision, speed, and flexibility with a fully custom bracket solution built for today's digital practice.",
      features: [
        "Custom bracket system: labial braces CAD designed to each patient's anatomy",
        "Indirect bonding trays: deliver brackets in one accurate, efficient placement",
        "Digital & AI workflows: advanced planning, analytics, and future same day 3D printing",
      ],
      image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&h=400&fit=crop&crop=center",
      gradient: "from-green-500/20 to-emerald-500/20",
      categoryGradient: "from-green-500 to-emerald-500",
      stats: { metric: "Precision Rate", value: "99.8%" },
    },
  ]

  return (
    <section ref={sectionRef} className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-10 sm:top-20 left-10 sm:left-20 w-32 sm:w-64 h-32 sm:h-64 bg-purple-500/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 sm:bottom-20 right-10 sm:right-20 w-40 sm:w-80 h-40 sm:h-80 bg-orange-500/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 sm:w-96 h-48 sm:h-96 bg-gradient-to-r from-blue-500/3 to-green-500/3 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      <div className="container mx-auto relative z-10">
        <div className="text-center mb-12 sm:mb-16 lg:mb-20">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-500/20 to-orange-600/20 text-orange-400 px-4 sm:px-6 py-2 sm:py-3 rounded-full text-sm font-medium mb-4 sm:mb-6 border border-orange-500/20 backdrop-blur-sm">
            <ExternalLink className="w-4 h-4" />
            CASE STUDY
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-balance mb-4 sm:mb-6 bg-gradient-to-r from-white via-gray-100 to-gray-300 bg-clip-text text-transparent">
            Why Leading Businesses Choose Our AI Solutions
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 max-w-2xl lg:max-w-3xl mx-auto text-balance leading-relaxed mb-6 sm:mb-8">
            Empower your business with cutting-edge AI technology that transforms raw data into actionable insights.
          </p>
          <Button className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-6 sm:px-8 py-2 sm:py-3 rounded-full font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-orange-500/25 border-0">
            <ArrowRight className="w-4 h-4 mr-2" />
            View All Case Studies
          </Button>
        </div>

        <div className="space-y-12 sm:space-y-16 lg:space-y-20">
          {caseStudies.map((study, index) => (
            <div
              key={index}
              data-index={index}
              className={`grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center transform transition-all duration-700 ${
                visibleItems.includes(index) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
              }`}
              style={{ transitionDelay: `${index * 300}ms` }}
            >
              <div className={`${index % 2 === 1 ? "lg:order-2" : ""} group`}>
                <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-br from-slate-800/60 to-slate-900/60 backdrop-blur-sm border border-slate-700/50 hover:border-orange-500/30 transition-all duration-500">
                  <div className="aspect-video relative">
                    <img
                      src={study.image || "/placeholder.svg"}
                      alt={study.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${study.gradient} opacity-0 group-hover:opacity-80 transition-opacity duration-500`}
                    ></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent"></div>

                    <div className="absolute bottom-4 left-4 bg-white/10 backdrop-blur-sm rounded-xl px-4 py-2 border border-white/20">
                      <div className="text-white text-sm font-medium">{study.stats.metric}</div>
                      <div className="text-orange-400 text-lg font-bold">{study.stats.value}</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className={`${index % 2 === 1 ? "lg:order-1" : ""} space-y-6 sm:space-y-8`}>
                <div
                  className={`inline-flex items-center gap-2 bg-gradient-to-r ${study.categoryGradient} text-white px-4 py-2 rounded-full text-sm font-medium shadow-lg`}
                >
                  <CheckCircle className="w-4 h-4" />
                  {study.category}
                </div>

                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-balance bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                  {study.title}
                </h3>

                <p className="text-gray-300 text-base sm:text-lg leading-relaxed">{study.description}</p>

                <ul className="space-y-4">
                  {study.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start group">
                      <div className="w-2 h-2 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full mt-2 mr-4 flex-shrink-0 group-hover:scale-125 transition-transform duration-300"></div>
                      <span className="text-gray-300 group-hover:text-gray-200 transition-colors duration-300 text-sm sm:text-base">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Button className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-6 py-3 rounded-xl font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-orange-500/25 border-0">
                    Read Full Case Study
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                  <Button
                    variant="outline"
                    className="border-slate-600 text-slate-300 hover:bg-slate-800 hover:text-white px-6 py-3 rounded-xl transition-all duration-300 bg-transparent"
                  >
                    View Demo
                    <ExternalLink className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
