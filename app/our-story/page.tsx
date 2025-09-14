"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function OurStoryPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Header />
      <main className="pt-16">
        {/* Hero Section */}
        <section className="relative py-32 overflow-hidden">
          <div className="absolute inset-0 bg-slate-950">
            <div className="absolute inset-0 bg-gradient-to-br from-slate-900/90 via-slate-950 to-navy-900/60"></div>

            <div
              className="absolute inset-0 opacity-30"
              style={{
                backgroundImage: `
                  linear-gradient(rgba(249, 115, 22, 0.15) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(249, 115, 22, 0.15) 1px, transparent 1px)
                `,
                backgroundSize: "60px 60px",
                animation: "grid-drift 25s linear infinite",
              }}
            ></div>

            <div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage: `
                  linear-gradient(rgba(30, 58, 138, 0.2) 0.5px, transparent 0.5px),
                  linear-gradient(90deg, rgba(30, 58, 138, 0.2) 0.5px, transparent 0.5px)
                `,
                backgroundSize: "30px 30px",
                animation: "grid-drift-reverse 20s linear infinite",
              }}
            ></div>

            <div className="absolute inset-0 bg-gradient-radial from-transparent via-slate-950/50 to-slate-950/80"></div>
          </div>

          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-block px-4 py-2 bg-gradient-to-r from-orange-500/10 to-orange-600/10 border border-orange-500/20 rounded-full text-orange-400 text-sm font-medium mb-8 backdrop-blur-sm">
                OUR STORY
              </div>
              <h1 className="text-5xl md:text-7xl font-bold mb-8 text-balance">
                Pioneering the Future of{" "}
                <span className="text-orange-400 bg-gradient-to-r from-orange-400 via-orange-500 to-orange-600 bg-clip-text">
                  AI Innovation
                </span>
              </h1>
              <p className="text-xl text-gray-300 mb-12 text-balance max-w-3xl mx-auto leading-relaxed">
                From a small team of visionaries to industry leaders, discover how we're transforming businesses through
                cutting-edge AI technology.
              </p>
            </div>
          </div>
        </section>

        {/* Timeline Section */}
        <section className="py-24 relative">
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900/50 to-slate-950">
            <div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage: `
                  linear-gradient(rgba(249, 115, 22, 0.1) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(249, 115, 22, 0.1) 1px, transparent 1px)
                `,
                backgroundSize: "40px 40px",
              }}
            ></div>
          </div>
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-white to-gray-300 bg-clip-text">
                Our Journey
              </h2>
              <div className="space-y-12">
                {[
                  {
                    year: "2019",
                    title: "The Beginning",
                    description: "Founded with a vision to democratize AI technology for businesses of all sizes.",
                  },
                  {
                    year: "2020",
                    title: "First Breakthrough",
                    description: "Launched our first AI-powered analytics platform, serving over 100 companies.",
                  },
                  {
                    year: "2022",
                    title: "Global Expansion",
                    description: "Expanded internationally, reaching clients across 25 countries worldwide.",
                  },
                  {
                    year: "2025",
                    title: "AI Revolution",
                    description:
                      "Leading the next generation of AI solutions with advanced machine learning capabilities.",
                  },
                ].map((milestone, index) => (
                  <div key={index} className="flex items-start space-x-8 group">
                    <div className="flex-shrink-0 w-24 text-right">
                      <span className="text-2xl font-bold text-orange-400">{milestone.year}</span>
                    </div>
                    <div className="flex-shrink-0 w-4 h-4 bg-gradient-to-r from-orange-400 to-orange-600 rounded-full mt-2 group-hover:scale-125 transition-transform duration-300 shadow-lg shadow-orange-500/50"></div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-semibold mb-2 group-hover:text-orange-400 transition-colors duration-300">
                        {milestone.title}
                      </h3>
                      <p className="text-gray-300 leading-relaxed">{milestone.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-24 relative">
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/50 via-slate-800/30 to-slate-900/50">
            <div
              className="absolute inset-0 opacity-15"
              style={{
                backgroundImage: `
                  linear-gradient(rgba(30, 58, 138, 0.1) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(30, 58, 138, 0.1) 1px, transparent 1px)
                `,
                backgroundSize: "50px 50px",
              }}
            ></div>
          </div>
          <div className="container mx-auto px-4 relative z-10">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text">
                Meet Our Team
              </h2>
              <p className="text-xl text-gray-300 max-w-2xl mx-auto">The brilliant minds behind our AI innovations</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {[
                {
                  name: "Sarah Chen",
                  role: "CEO & Co-Founder",
                  image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop&crop=face",
                },
                {
                  name: "Marcus Rodriguez",
                  role: "CTO & Co-Founder",
                  image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face",
                },
                {
                  name: "Dr. Emily Watson",
                  role: "Head of AI Research",
                  image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face",
                },
              ].map((member, index) => (
                <div key={index} className="group cursor-pointer">
                  <div className="relative overflow-hidden rounded-2xl mb-6 border border-slate-700/50 group-hover:border-orange-500/30 transition-all duration-300">
                    <img
                      src={member.image || "/placeholder.svg"}
                      alt={member.name}
                      className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  <h3 className="text-xl font-semibold mb-2 group-hover:text-orange-400 transition-colors duration-300">
                    {member.name}
                  </h3>
                  <p className="text-gray-400">{member.role}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-24 relative">
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900/50 to-slate-950">
            <div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage: `
                  linear-gradient(rgba(249, 115, 22, 0.1) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(249, 115, 22, 0.1) 1px, transparent 1px)
                `,
                backgroundSize: "60px 60px",
              }}
            ></div>
          </div>
          <div className="container mx-auto px-4 relative z-10">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text">
                Our Values
              </h2>
              <p className="text-xl text-gray-300 max-w-2xl mx-auto">The principles that guide everything we do</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {[
                {
                  title: "Innovation First",
                  description: "We push the boundaries of what's possible with AI technology.",
                },
                {
                  title: "Client Success",
                  description: "Your success is our success. We're committed to delivering results.",
                },
                {
                  title: "Ethical AI",
                  description: "We believe in responsible AI development that benefits everyone.",
                },
              ].map((value, index) => (
                <div key={index} className="text-center group">
                  <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-orange-500/25">
                    <div className="w-8 h-8 bg-white rounded-lg"></div>
                  </div>
                  <h3 className="text-xl font-semibold mb-4 group-hover:text-orange-400 transition-colors duration-300">
                    {value.title}
                  </h3>
                  <p className="text-gray-300 leading-relaxed">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />

      <style jsx>{`
        @keyframes grid-drift {
          0% { transform: translate(0, 0); }
          100% { transform: translate(60px, 60px); }
        }
        
        @keyframes grid-drift-reverse {
          0% { transform: translate(0, 0); }
          100% { transform: translate(-30px, -30px); }
        }
        
        .bg-gradient-radial {
          background: radial-gradient(circle, var(--tw-gradient-stops));
        }
      `}</style>
    </div>
  )
}
