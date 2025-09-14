"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"

export default function PricingPage() {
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
                PRICING
              </div>
              <h1 className="text-5xl md:text-7xl font-bold mb-8 text-balance">
                Choose Your{" "}
                <span className="text-orange-400 bg-gradient-to-r from-orange-400 via-orange-500 to-orange-600 bg-clip-text">
                  AI Journey
                </span>
              </h1>
              <p className="text-xl text-gray-300 mb-12 text-balance max-w-3xl mx-auto leading-relaxed">
                Flexible pricing plans designed to scale with your business needs and AI ambitions.
              </p>
            </div>
          </div>
        </section>

        {/* Pricing Cards */}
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
            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {[
                {
                  name: "Starter",
                  price: "$99",
                  period: "/month",
                  description: "Perfect for small businesses getting started with AI",
                  features: [
                    "Up to 10,000 API calls",
                    "Basic analytics dashboard",
                    "Email support",
                    "Standard integrations",
                    "1 custom model",
                  ],
                  popular: false,
                },
                {
                  name: "Professional",
                  price: "$299",
                  period: "/month",
                  description: "Ideal for growing companies scaling their AI operations",
                  features: [
                    "Up to 100,000 API calls",
                    "Advanced analytics & insights",
                    "Priority support",
                    "All integrations included",
                    "5 custom models",
                    "Custom training data",
                    "API access",
                  ],
                  popular: true,
                },
                {
                  name: "Enterprise",
                  price: "Custom",
                  period: "",
                  description: "Tailored solutions for large-scale AI implementations",
                  features: [
                    "Unlimited API calls",
                    "Enterprise analytics suite",
                    "24/7 dedicated support",
                    "Custom integrations",
                    "Unlimited custom models",
                    "On-premise deployment",
                    "SLA guarantees",
                    "Custom training & consulting",
                  ],
                  popular: false,
                },
              ].map((plan, index) => (
                <div
                  key={index}
                  className={`relative p-8 rounded-3xl border transition-all duration-300 hover:scale-105 backdrop-blur-sm ${
                    plan.popular
                      ? "border-orange-500 bg-gradient-to-br from-orange-500/10 via-orange-600/5 to-orange-500/10 shadow-2xl shadow-orange-500/20"
                      : "border-slate-700 bg-gradient-to-br from-slate-900/80 to-slate-800/50 hover:border-slate-600"
                  }`}
                >
                  {plan.popular && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                      <span className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
                        Most Popular
                      </span>
                    </div>
                  )}

                  <div className="text-center mb-8">
                    <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                    <div className="mb-4">
                      <span className="text-4xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text">
                        {plan.price}
                      </span>
                      <span className="text-gray-400">{plan.period}</span>
                    </div>
                    <p className="text-gray-300 text-sm">{plan.description}</p>
                  </div>

                  <ul className="space-y-4 mb-8">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center space-x-3">
                        <Check size={20} className="text-orange-400 flex-shrink-0" />
                        <span className="text-gray-300">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    className={`w-full py-3 rounded-xl font-semibold transition-all duration-300 ${
                      plan.popular
                        ? "bg-gradient-to-r from-orange-500 via-orange-600 to-orange-700 hover:from-orange-600 hover:via-orange-700 hover:to-orange-800 text-white shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 border border-orange-400/20"
                        : "bg-gradient-to-r from-slate-800 to-slate-700 hover:from-slate-700 hover:to-slate-600 text-white border border-slate-600 hover:border-slate-500"
                    }`}
                  >
                    {plan.name === "Enterprise" ? "Contact Sales" : "Get Started"}
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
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
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text">
                  Frequently Asked Questions
                </h2>
                <p className="text-xl text-gray-300">Everything you need to know about our pricing</p>
              </div>
              <div className="space-y-6">
                {[
                  {
                    question: "Can I change my plan at any time?",
                    answer:
                      "Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately and billing is prorated.",
                  },
                  {
                    question: "What happens if I exceed my API limits?",
                    answer:
                      "We'll notify you when you're approaching your limits. You can either upgrade your plan or purchase additional API calls as needed.",
                  },
                  {
                    question: "Do you offer custom enterprise solutions?",
                    answer:
                      "Our Enterprise plan includes custom integrations, on-premise deployment, and dedicated support tailored to your specific needs.",
                  },
                  {
                    question: "Is there a free trial available?",
                    answer:
                      "Yes, we offer a 14-day free trial for all plans so you can experience our AI solutions before committing.",
                  },
                ].map((faq, index) => (
                  <div
                    key={index}
                    className="border border-slate-700 rounded-xl p-6 hover:border-orange-500/30 transition-all duration-300 bg-gradient-to-br from-slate-900/50 to-slate-800/30 backdrop-blur-sm hover:shadow-lg hover:shadow-orange-500/10"
                  >
                    <h3 className="text-xl font-semibold mb-3 text-orange-400">{faq.question}</h3>
                    <p className="text-gray-300 leading-relaxed">{faq.answer}</p>
                  </div>
                ))}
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
