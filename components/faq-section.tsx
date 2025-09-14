"use client"

import { useState } from "react"
import { ChevronDown, ChevronUp } from "lucide-react"

export function FAQSection() {
  const [openFAQ, setOpenFAQ] = useState(0)

  const faqs = [
    {
      question: "How does our product engineering approach drive business outcomes?",
      answer:
        "Our product engineering philosophy goes beyond code—we build solutions that transform your business metrics. By applying our expertise across multiple programming languages and frameworks, we create customized solutions that address your specific industry challenges.\n\nWe combine technical excellence with strategic thinking—every feature we build connects directly to your business objectives, whether that's increasing customer satisfaction, reducing operational costs, or accelerating time-to-market.",
    },
    {
      question: "Why choose product engineering over traditional development?",
      answer:
        "Product engineering takes a holistic approach to building solutions that scale with your business needs and market demands.",
    },
    {
      question: "How do we select the right stack for your specific challenges?",
      answer:
        "We analyze your business requirements, scalability needs, and team capabilities to recommend the optimal technology stack.",
    },
    {
      question: "How do we build solutions that grow with your business?",
      answer:
        "Our solutions are designed with scalability and flexibility in mind, allowing for seamless growth and adaptation.",
    },
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900/50">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-16">
          <div className="inline-block bg-orange-500/20 text-orange-500 px-4 py-2 rounded-full text-sm font-medium mb-6">
            FAQ
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-balance">Frequently Asked Questions</h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="border border-slate-700 rounded-lg overflow-hidden">
              <button
                className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-slate-800/50 transition-colors"
                onClick={() => setOpenFAQ(openFAQ === index ? -1 : index)}
              >
                <span className="font-semibold text-white">{faq.question}</span>
                {openFAQ === index ? (
                  <ChevronUp className="w-5 h-5 text-orange-500" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-400" />
                )}
              </button>
              {openFAQ === index && (
                <div className="px-6 pb-4">
                  <div className="text-gray-300 whitespace-pre-line">{faq.answer}</div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
