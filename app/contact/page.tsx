"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Mail, Phone, MapPin, Clock } from "lucide-react"

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Header />
      <main className="pt-16">
        {/* Hero Section */}
        <section className="relative py-32 overflow-hidden">
          <div className="absolute inset-0 bg-slate-950">
            <div className="absolute inset-0 bg-gradient-to-br from-slate-900/90 via-slate-950 to-navy-900/60"></div>

            {/* Primary grid pattern */}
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

            {/* Secondary grid pattern */}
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

            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-radial from-transparent via-slate-950/50 to-slate-950/80"></div>
          </div>

          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-block px-4 py-2 bg-gradient-to-r from-orange-500/10 to-orange-600/10 border border-orange-500/20 rounded-full text-orange-400 text-sm font-medium mb-8 backdrop-blur-sm">
                CONTACT US
              </div>
              <h1 className="text-5xl md:text-7xl font-bold mb-8 text-balance">
                Let's Build the Future{" "}
                <span className="text-orange-400 bg-gradient-to-r from-orange-400 via-orange-500 to-orange-600 bg-clip-text">
                  Together
                </span>
              </h1>
              <p className="text-xl text-gray-300 mb-12 text-balance max-w-3xl mx-auto leading-relaxed">
                Ready to transform your business with AI? Get in touch with our experts and discover what's possible.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Form & Info */}
        <section className="py-24 relative">
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900/50 to-slate-950"></div>
          <div className="container mx-auto px-4 relative z-10">
            <div className="grid lg:grid-cols-2 gap-16 max-w-6xl mx-auto">
              {/* Contact Form */}
              <div className="space-y-8">
                <div>
                  <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-white to-gray-300 bg-clip-text">
                    Send us a message
                  </h2>
                  <p className="text-gray-300">Fill out the form below and we'll get back to you within 24 hours.</p>
                </div>

                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium mb-2">First Name</label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl focus:border-orange-500 focus:outline-none transition-colors duration-300"
                        placeholder="John"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Last Name</label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl focus:border-orange-500 focus:outline-none transition-colors duration-300"
                        placeholder="Doe"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Email</label>
                    <input
                      type="email"
                      className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl focus:border-orange-500 focus:outline-none transition-colors duration-300"
                      placeholder="john@company.com"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Company</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl focus:border-orange-500 focus:outline-none transition-colors duration-300"
                      placeholder="Your Company"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Message</label>
                    <textarea
                      rows={6}
                      className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl focus:border-orange-500 focus:outline-none transition-colors duration-300 resize-none"
                      placeholder="Tell us about your project and how we can help..."
                    ></textarea>
                  </div>

                  <Button className="w-full bg-gradient-to-r from-orange-500 via-orange-600 to-orange-700 hover:from-orange-600 hover:via-orange-700 hover:to-orange-800 text-white py-4 rounded-xl font-semibold shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 transition-all duration-300 hover:scale-105 border border-orange-400/20">
                    <span className="relative">Send Message</span>
                  </Button>
                </form>
              </div>

              {/* Contact Info */}
              <div className="space-y-8">
                <div>
                  <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-white to-gray-300 bg-clip-text">
                    Get in touch
                  </h2>
                  <p className="text-gray-300">
                    We're here to help you succeed. Reach out through any of these channels.
                  </p>
                </div>

                <div className="space-y-6">
                  {[
                    {
                      icon: Mail,
                      title: "Email",
                      info: "hello@webxsys.com",
                      subtitle: "We'll respond within 24 hours",
                    },
                    { icon: Phone, title: "Phone", info: "+1 (555) 123-4567", subtitle: "Mon-Fri 9AM-6PM EST" },
                    {
                      icon: MapPin,
                      title: "Office",
                      info: "123 Innovation Drive, Tech City, TC 12345",
                      subtitle: "Visit us for a coffee chat",
                    },
                    {
                      icon: Clock,
                      title: "Business Hours",
                      info: "Monday - Friday: 9AM - 6PM EST",
                      subtitle: "Weekend support available",
                    },
                  ].map((contact, index) => (
                    <div
                      key={index}
                      className="flex items-start space-x-4 p-6 bg-gradient-to-br from-slate-900/80 to-slate-800/50 rounded-xl border border-slate-700/50 hover:border-orange-500/30 transition-all duration-300 backdrop-blur-sm hover:shadow-lg hover:shadow-orange-500/10"
                    >
                      <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-orange-400 to-orange-600 rounded-xl flex items-center justify-center shadow-lg">
                        <contact.icon size={24} className="text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-1">{contact.title}</h3>
                        <p className="text-orange-400 mb-1">{contact.info}</p>
                        <p className="text-sm text-gray-400">{contact.subtitle}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="p-6 bg-gradient-to-br from-orange-500/10 via-orange-600/5 to-orange-500/10 border border-orange-500/20 rounded-xl backdrop-blur-sm">
                  <h3 className="font-semibold mb-2 text-orange-400">Need immediate assistance?</h3>
                  <p className="text-sm text-gray-300 mb-4">
                    For urgent matters or technical support, our team is available 24/7.
                  </p>
                  <Button className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-6 py-2 rounded-lg font-medium transition-all duration-300 hover:scale-105 shadow-lg shadow-orange-500/25">
                    Emergency Support
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section className="py-24 relative">
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/50 via-slate-800/30 to-slate-900/50">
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
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-white to-gray-300 bg-clip-text">
                  Visit Our Office
                </h2>
                <p className="text-gray-300">Located in the heart of the tech district</p>
              </div>
              <div className="bg-gradient-to-br from-slate-800/80 to-slate-900/60 rounded-2xl p-8 text-center border border-slate-700/50 backdrop-blur-sm">
                <div className="w-full h-64 bg-gradient-to-br from-slate-700/50 to-slate-800/50 rounded-xl flex items-center justify-center border border-slate-600/30">
                  <p className="text-gray-400">Interactive Map Coming Soon</p>
                </div>
              </div>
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
