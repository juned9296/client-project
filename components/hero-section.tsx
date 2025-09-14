"use client"

import { Button } from "@/components/ui/button"
import { useEffect, useState } from "react"
import Link from "next/link"

export function HeroSection() {
  const [mounted, setMounted] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    setMounted(true)

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  return (
    <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden min-h-screen flex items-center">
      <div className="absolute inset-0 bg-slate-950">
        {/* Base gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/90 via-slate-950 to-navy-900/60"></div>

        {/* Primary animated grid - larger cells */}
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage: `
              linear-gradient(rgba(249, 115, 22, 0.2) 2px, transparent 2px),
              linear-gradient(90deg, rgba(249, 115, 22, 0.2) 2px, transparent 2px)
            `,
            backgroundSize: "80px 80px",
            animation: "grid-move 30s linear infinite",
          }}
        ></div>

        {/* Secondary grid - medium cells with different color */}
        <div
          className="absolute inset-0 opacity-25"
          style={{
            backgroundImage: `
              linear-gradient(rgba(30, 58, 138, 0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(30, 58, 138, 0.3) 1px, transparent 1px)
            `,
            backgroundSize: "40px 40px",
            animation: "grid-move-reverse 25s linear infinite",
          }}
        ></div>

        {/* Tertiary grid - fine details */}
        <div
          className="absolute inset-0 opacity-15"
          style={{
            backgroundImage: `
              linear-gradient(rgba(249, 115, 22, 0.4) 0.5px, transparent 0.5px),
              linear-gradient(90deg, rgba(249, 115, 22, 0.4) 0.5px, transparent 0.5px)
            `,
            backgroundSize: "20px 20px",
            animation: "grid-pulse 20s ease-in-out infinite",
          }}
        ></div>

        {/* Grid intersection highlights */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `
              radial-gradient(circle at 0 0, rgba(249, 115, 22, 0.6) 2px, transparent 2px)
            `,
            backgroundSize: "80px 80px",
            animation: "grid-glow 15s ease-in-out infinite",
          }}
        ></div>

        {/* Interactive gradient that follows mouse with enhanced effect */}
        <div
          className="absolute w-[600px] h-[600px] bg-gradient-radial from-orange-500/30 via-orange-500/15 via-navy-600/10 to-transparent rounded-full blur-3xl transition-all duration-500 ease-out"
          style={{
            left: mousePosition.x - 300,
            top: mousePosition.y - 300,
          }}
        ></div>

        {/* Additional radial overlay for depth */}
        <div className="absolute inset-0 bg-gradient-radial from-transparent via-slate-950/50 to-slate-950/80"></div>
      </div>
      <div className="absolute inset-0 overflow-hidden">
        {/* Animated particles with varied sizes and colors */}
        {[...Array(40)].map((_, i) => (
          <div
            key={i}
            className={`absolute rounded-full animate-pulse ${
              i % 4 === 0
                ? "w-3 h-3 bg-orange-400/50"
                : i % 4 === 1
                  ? "w-2 h-2 bg-navy-400/40"
                  : i % 4 === 2
                    ? "w-1.5 h-1.5 bg-orange-500/60"
                    : "w-1 h-1 bg-orange-600/70"
            }`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 8}s`,
              animationDuration: `${3 + Math.random() * 5}s`,
            }}
          ></div>
        ))}

        {/* Enhanced floating geometric shapes */}
        {[...Array(12)].map((_, i) => (
          <div
            key={`shape-${i}`}
            className="absolute opacity-20 animate-float-complex"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 15}s`,
              animationDuration: `${10 + Math.random() * 8}s`,
            }}
          >
            <div
              className={`${
                i % 3 === 0
                  ? "w-12 h-12 border-2 border-orange-500/40 rotate-45"
                  : i % 3 === 1
                    ? "w-10 h-10 border-2 border-navy-400/50 rounded-full"
                    : "w-8 h-8 border-2 border-orange-400/60 rounded-sm rotate-12"
              }`}
            ></div>
          </div>
        ))}

        {/* Grid accent lines */}
        {[...Array(6)].map((_, i) => (
          <div
            key={`line-${i}`}
            className="absolute bg-gradient-to-r from-transparent via-orange-500/30 to-transparent h-px animate-pulse"
            style={{
              left: "0",
              right: "0",
              top: `${20 + i * 15}%`,
              animationDelay: `${i * 2}s`,
              animationDuration: "4s",
            }}
          ></div>
        ))}
      </div>

      <div className="container mx-auto text-center relative z-10">
        <div
          className={`transition-all duration-1000 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <h1 className="text-4xl sm:text-5xl lg:text-7xl xl:text-8xl font-bold text-balance mb-8 leading-tight">
            Turning Ideas into Impact with the{" "}
            <span className="relative inline-block">
              <span className="text-orange-400 bg-clip-text bg-gradient-to-r from-orange-400 via-orange-500 to-orange-600 font-extrabold relative z-10 drop-shadow-lg">
                Power of AI
              </span>
              {/* Enhanced text decoration */}
              <div className="absolute -bottom-3 left-0 right-0 h-1.5 bg-gradient-to-r from-orange-400 via-orange-500 to-orange-600 rounded-full animate-pulse shadow-lg shadow-orange-500/50"></div>
              <div
                className="absolute -inset-3 bg-gradient-to-r from-orange-400/30 to-orange-600/30 rounded-xl blur-2xl opacity-0 animate-pulse"
                style={{ animationDelay: "1s" }}
              ></div>
            </span>
          </h1>
        </div>

        <div
          className={`transition-all duration-1000 delay-300 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <p className="text-xl lg:text-2xl text-gray-200 max-w-4xl mx-auto mb-12 text-balance leading-relaxed font-light drop-shadow-sm">
            We don't just build technology — we craft possibilities. Our team blends agility, expertise, and
            intelligence to bring your boldest ideas to life.
          </p>
        </div>

        <div
          className={`transition-all duration-1000 delay-500 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <Link href="/contact">
            <Button className="group relative bg-gradient-to-r from-orange-500 via-orange-600 to-orange-700 hover:from-orange-600 hover:via-orange-700 hover:to-orange-800 text-white px-16 py-8 rounded-full text-xl font-semibold shadow-2xl shadow-orange-500/40 hover:shadow-orange-500/60 transition-all duration-500 hover:scale-110 transform overflow-hidden border border-orange-400/20">
              <span className="absolute inset-0 bg-gradient-to-r from-orange-400 to-orange-500 rounded-full opacity-0 group-hover:opacity-40 transition-opacity duration-500"></span>
              <span className="absolute -inset-2 bg-gradient-to-r from-orange-400 to-orange-600 rounded-full opacity-0 group-hover:opacity-30 blur-lg transition-opacity duration-500"></span>
              <span className="relative flex items-center">
                <span className="mr-4 text-2xl transition-transform duration-500 group-hover:translate-x-2">→</span>
                Get Started
              </span>
            </Button>
          </Link>
        </div>

        {/* Trusted by Industry Leaders */}
        <div
          className={`mt-24 transition-all duration-1000 delay-700 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <p className="text-sm text-gray-500 mb-12 uppercase tracking-wider font-medium">
            Trusted by Industry Leaders
          </p>
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900/50 via-slate-800/30 to-slate-900/50 p-8 border border-slate-800/50">
            <div className="flex animate-scroll-infinite">
              {[...Array(2)].map((_, setIndex) => (
                <div key={setIndex} className="flex items-center gap-16 mr-16">
                  {["CRITICAL RIVER", "ZSCALER", "KLOWEN", "DOORDASH", "MICROSOFT", "GOOGLE"].map((company) => (
                    <div
                      key={company}
                      className="text-gray-400 text-xl font-bold hover:text-orange-400 transition-all duration-300 cursor-pointer whitespace-nowrap transform hover:scale-110"
                    >
                      {company}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes grid-move {
          0% { transform: translate(0, 0); }
          100% { transform: translate(80px, 80px); }
        }
        
        @keyframes grid-move-reverse {
          0% { transform: translate(0, 0); }
          100% { transform: translate(-40px, -40px); }
        }
        
        @keyframes grid-pulse {
          0%, 100% { opacity: 0.15; }
          50% { opacity: 0.3; }
        }
        
        @keyframes grid-glow {
          0%, 100% { opacity: 0.2; }
          50% { opacity: 0.4; }
        }
        
        @keyframes scroll-infinite {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        
        @keyframes float-complex {
          0%, 100% { transform: translateY(0px) rotate(0deg) scale(1); }
          25% { transform: translateY(-15px) rotate(90deg) scale(1.1); }
          50% { transform: translateY(-30px) rotate(180deg) scale(0.9); }
          75% { transform: translateY(-15px) rotate(270deg) scale(1.1); }
        }
        
        .animate-scroll-infinite {
          animation: scroll-infinite 40s linear infinite;
        }
        
        .animate-float-complex {
          animation: float-complex 12s ease-in-out infinite;
        }
        
        .bg-gradient-radial {
          background: radial-gradient(circle, var(--tw-gradient-stops));
        }
      `}</style>
    </section>
  )
}
