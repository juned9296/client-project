export function ProcessSection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900/50">
      <div className="container mx-auto">
        {/* Performance Metrics */}
        <div className="text-center mb-20">
          <h2 className="text-4xl sm:text-5xl font-bold mb-16">Performance You Can Measure</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="text-5xl font-bold text-orange-500 mb-2">98.7%</div>
              <div className="text-gray-300">Client Retention Rate</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-orange-500 mb-2">$250M+</div>
              <div className="text-gray-300">Assets Managed</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-orange-500 mb-2">120+</div>
              <div className="text-gray-300">Automated Strategies</div>
            </div>
          </div>
        </div>

        {/* Process Steps */}
        <div className="text-center mb-16">
          <div className="inline-block bg-orange-500/20 text-orange-500 px-4 py-2 rounded-full text-sm font-medium mb-6">
            PROCESS
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-balance mb-6">How we bring your ideas to life</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto text-balance">
            Discover how our step-by-step process guides you from the initial idea to the final, polished product.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="mb-8">
              <img
                src="https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?w=400&h=300&fit=crop&crop=center"
                alt="Discovery Call"
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
            </div>
            <h3 className="text-2xl font-bold mb-4">Schedule Your Discovery Call</h3>
            <p className="text-gray-300">
              Jump on a quick call with us. Share your goals, challenges, and vision and help us get up to speed.
            </p>
          </div>

          <div className="text-center">
            <div className="mb-8">
              <img
                src="https://images.unsplash.com/photo-1551434678-e076c223a692?w=400&h=300&fit=crop&crop=center"
                alt="Set Priorities"
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
            </div>
            <h3 className="text-2xl font-bold mb-4">Set Priorities Together</h3>
            <p className="text-gray-300">
              We map out the must-have features, timelines, and success metrics so every step counts.
            </p>
          </div>

          <div className="text-center">
            <div className="mb-8">
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=300&fit=crop&crop=center"
                alt="Launch with Confidence"
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
            </div>
            <h3 className="text-2xl font-bold mb-4">Launch with Confidence</h3>
            <p className="text-gray-300">
              Our team designs, builds, and deploys your software. You go live, your patients benefit.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
