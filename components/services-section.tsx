"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import {
  Sparkles,
  TrendingUp,
  Zap,
  MessageSquare,
  Database,
  Smartphone,
  BarChart3,
  Headphones,
  Link,
  ArrowRight,
} from "lucide-react"

export function ServicesSection() {
  const [visibleItems, setVisibleItems] = useState<number[]>([])
  const sectionRef = useRef<HTMLDivElement>(null)

  const services = [
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: "Generative AI & Custom Copilots",
      description:
        "Write reports, code, or review documents with AI trained on your own datasafe, secure, and personalized.",
      gradient: "from-purple-500/20 to-pink-500/20",
      iconBg: "from-purple-500 to-pink-500",
      iconColor: "text-white",
      buttonGradient: "from-purple-500/10 to-pink-500/10 hover:from-purple-500/20 hover:to-pink-500/20",
      borderColor: "border-purple-500/20 hover:border-purple-500/40",
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: "Predictive Analytics",
      description:
        "Get early warnings on sales dips, customer churn, and market shifts before they impact your numbers.",
      gradient: "from-blue-500/20 to-cyan-500/20",
      iconBg: "from-blue-500 to-cyan-500",
      iconColor: "text-white",
      buttonGradient: "from-blue-500/10 to-cyan-500/10 hover:from-blue-500/20 hover:to-cyan-500/20",
      borderColor: "border-blue-500/20 hover:border-blue-500/40",
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Intelligent Automation",
      description:
        "Take boring, repetitive tasks off your team's plate so they can focus on the work that really matters.",
      gradient: "from-orange-500/20 to-red-500/20",
      iconBg: "from-orange-500 to-red-500",
      iconColor: "text-white",
      buttonGradient: "from-orange-500/10 to-red-500/10 hover:from-orange-500/20 hover:to-red-500/20",
      borderColor: "border-orange-500/20 hover:border-orange-500/40",
    },
    {
      icon: <MessageSquare className="w-6 h-6" />,
      title: "Natural Language Processing",
      description:
        "From smart chatbots to instant document search, make conversations with your data fast and effortless.",
      gradient: "from-green-500/20 to-emerald-500/20",
      iconBg: "from-green-500 to-emerald-500",
      iconColor: "text-white",
      buttonGradient: "from-green-500/10 to-emerald-500/10 hover:from-green-500/20 hover:to-emerald-500/20",
      borderColor: "border-green-500/20 hover:border-green-500/40",
    },
    {
      icon: <Database className="w-6 h-6" />,
      title: "Smart ERP Solutions",
      description:
        "Run smoother operations with smarter inventory, flexible scheduling, and faster financial close on SAP or Dynamics.",
      gradient: "from-indigo-500/20 to-purple-500/20",
      iconBg: "from-indigo-500 to-purple-500",
      iconColor: "text-white",
      buttonGradient: "from-indigo-500/10 to-purple-500/10 hover:from-indigo-500/20 hover:to-purple-500/20",
      borderColor: "border-indigo-500/20 hover:border-indigo-500/40",
    },
    {
      icon: <Smartphone className="w-6 h-6" />,
      title: "Custom Apps & APIs",
      description:
        "Launch powerful apps and APIs built with AI, optimized for seamless web, mobile, and scalable enterprise deployments.",
      gradient: "from-pink-500/20 to-rose-500/20",
      iconBg: "from-pink-500 to-rose-500",
      iconColor: "text-white",
      buttonGradient: "from-pink-500/10 to-rose-500/10 hover:from-pink-500/20 hover:to-rose-500/20",
      borderColor: "border-pink-500/20 hover:border-pink-500/40",
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: "Insightful Dashboards",
      description: "Turn complex AI insights into simple, clear visuals that everyone can act on.",
      gradient: "from-yellow-500/20 to-orange-500/20",
      iconBg: "from-yellow-500 to-orange-500",
      iconColor: "text-white",
      buttonGradient: "from-yellow-500/10 to-orange-500/10 hover:from-yellow-500/20 hover:to-orange-500/20",
      borderColor: "border-yellow-500/20 hover:border-yellow-500/40",
    },
    {
      icon: <Headphones className="w-6 h-6" />,
      title: "Dedicated Support",
      description: "Our experts are here 24/7 to guide your AI journey from first steps to full deployment.",
      gradient: "from-teal-500/20 to-cyan-500/20",
      iconBg: "from-teal-500 to-cyan-500",
      iconColor: "text-white",
      buttonGradient: "from-teal-500/10 to-cyan-500/10 hover:from-teal-500/20 hover:to-cyan-500/20",
      borderColor: "border-teal-500/20 hover:border-teal-500/40",
    },
    {
      icon: <Link className="w-6 h-6" />,
      title: "Seamless Integrations",
      description: "Bring ERP, CRM, e-commerce, and cloud apps together into one connected, AI-ready ecosystem.",
      gradient: "from-violet-500/20 to-purple-500/20",
      iconBg: "from-violet-500 to-purple-500",
      iconColor: "text-white",
      buttonGradient: "from-violet-500/10 to-purple-500/10 hover:from-violet-500/20 hover:to-purple-500/20",
      borderColor: "border-violet-500/20 hover:border-violet-500/40",
    },
  ]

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

    const cards = sectionRef.current?.querySelectorAll("[data-index]")
    cards?.forEach((card) => observer.observe(card))

    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-900/80 via-slate-950 to-navy-900/50 relative overflow-hidden"
    >
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-48 sm:w-96 h-48 sm:h-96 bg-orange-500/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-48 sm:w-96 h-48 sm:h-96 bg-blue-500/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 sm:w-96 h-64 sm:h-96 bg-gradient-to-r from-purple-500/3 to-pink-500/3 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      <div className="container mx-auto relative z-10">
        <div className="text-center mb-12 sm:mb-16 lg:mb-20">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-500/20 to-orange-600/20 text-orange-400 px-4 sm:px-6 py-2 sm:py-3 rounded-full text-sm font-medium mb-4 sm:mb-6 border border-orange-500/20 backdrop-blur-sm">
            <Zap className="w-4 h-4" />
            WHY CHOOSE US
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-balance mb-4 sm:mb-6 bg-gradient-to-r from-white via-gray-100 to-gray-300 bg-clip-text text-transparent">
            Why Leading Businesses Choose Our AI Solutions
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 max-w-2xl lg:max-w-3xl mx-auto text-balance leading-relaxed mb-6 sm:mb-8">
            Empower your business with cutting-edge AI technology that transforms raw data into actionable insights.
          </p>
          <Button className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-6 sm:px-8 py-2 sm:py-3 rounded-full font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-orange-500/25 border-0">
            Explore All Services
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              data-index={index}
              className={`group relative bg-gradient-to-br from-slate-800/60 to-slate-900/60 p-6 sm:p-8 rounded-2xl sm:rounded-3xl border border-slate-700/50 backdrop-blur-sm hover:border-orange-500/30 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-orange-500/10 transform ${
                visibleItems.includes(index) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{
                transitionDelay: `${index * 100}ms`,
              }}
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl sm:rounded-3xl`}
              ></div>

              <div className="relative z-10">
                <div
                  className={`w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br ${service.iconBg} rounded-2xl flex items-center justify-center ${service.iconColor} mb-6 sm:mb-8 group-hover:scale-110 transition-transform duration-300 shadow-lg`}
                >
                  {service.icon}
                </div>

                <h3 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6 group-hover:text-white transition-colors duration-300 text-balance">
                  {service.title}
                </h3>

                <p className="text-gray-300 group-hover:text-gray-200 transition-colors duration-300 leading-relaxed text-sm sm:text-base mb-6 sm:mb-8">
                  {service.description}
                </p>

                <Button
                  variant="ghost"
                  size="sm"
                  className={`w-full bg-gradient-to-r ${service.buttonGradient} text-white border ${service.borderColor} rounded-xl transition-all duration-300 hover:scale-105`}
                >
                  Get Started
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>

                <div className="absolute top-4 right-4 w-2 h-2 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
