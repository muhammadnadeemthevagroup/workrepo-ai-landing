export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="text-2xl font-bold text-gray-900">WorkRepo AI</div>
            <button className="bg-blue-600 text-white px-6 py-2.5 rounded-lg font-medium hover:bg-blue-700 transition-colors">
              Book a Demo
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-20 pb-24 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
            Stop Losing Track of<br />Your Operations
          </h1>
          <p className="text-xl lg:text-2xl text-gray-600 mb-10 max-w-3xl mx-auto leading-relaxed">
            WorkRepo AI handles ticket management, follow-ups, and internal workflows so your operations team can focus on what actually matters.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/20">
              Book a Demo
            </button>
            <button className="bg-white text-gray-900 px-8 py-4 rounded-lg text-lg font-semibold border-2 border-gray-200 hover:border-gray-300 transition-colors">
              See How It Works
            </button>
          </div>
          <p className="text-sm text-gray-500 mt-6">No credit card required · 14-day free trial</p>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-12 bg-gray-50 border-y border-gray-100">
        <div className="max-w-6xl mx-auto px-6">
          <p className="text-center text-sm font-medium text-gray-500 mb-8 uppercase tracking-wider">
            Trusted by operations teams at
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-items-center opacity-40">
            <div className="text-2xl font-bold text-gray-900">Company A</div>
            <div className="text-2xl font-bold text-gray-900">Company B</div>
            <div className="text-2xl font-bold text-gray-900">Company C</div>
            <div className="text-2xl font-bold text-gray-900">Company D</div>
          </div>
        </div>
      </section>

      {/* Problem / Solution */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Operations teams waste hours every day on manual tracking
              </h2>
              <ul className="space-y-4 text-lg text-gray-600">
                <li className="flex items-start gap-3">
                  <span className="text-red-500 text-2xl">✕</span>
                  <span>Tickets fall through the cracks</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-red-500 text-2xl">✕</span>
                  <span>Follow-ups get missed</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-red-500 text-2xl">✕</span>
                  <span>No visibility into what&apos;s actually happening</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-red-500 text-2xl">✕</span>
                  <span>Team members duplicate effort</span>
                </li>
              </ul>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-12 rounded-2xl">
              <h3 className="text-3xl font-bold text-gray-900 mb-6">
                WorkRepo AI automates it all
              </h3>
              <ul className="space-y-4 text-lg text-gray-700">
                <li className="flex items-start gap-3">
                  <span className="text-blue-600 text-2xl">✓</span>
                  <span>Every ticket tracked automatically</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-blue-600 text-2xl">✓</span>
                  <span>Intelligent follow-up reminders</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-blue-600 text-2xl">✓</span>
                  <span>Real-time operational dashboard</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-blue-600 text-2xl">✓</span>
                  <span>Team coordination made simple</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-gray-50 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Everything your operations team needs
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Built specifically for agencies and operations teams who need to move fast without losing control
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl border border-gray-200">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">📋</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Smart Ticket Management</h3>
              <p className="text-gray-600">
                Automatically categorize, prioritize, and route tickets to the right team member.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl border border-gray-200">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">🔔</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Follow-Up Automation</h3>
              <p className="text-gray-600">
                Never miss a follow-up again. AI reminds you at exactly the right time.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl border border-gray-200">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">📊</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Real-Time Dashboard</h3>
              <p className="text-gray-600">
                See exactly what&apos;s happening across your operations in one unified view.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl border border-gray-200">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">🤝</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Team Collaboration</h3>
              <p className="text-gray-600">
                Keep everyone in sync with shared context and automated handoffs.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl border border-gray-200">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">⚡</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Workflow Automation</h3>
              <p className="text-gray-600">
                Build custom workflows that adapt to how your team actually works.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl border border-gray-200">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">🔗</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Native Integrations</h3>
              <p className="text-gray-600">
                Connect with Slack, email, CRM, and all your existing tools instantly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              From chaos to clarity in 3 steps
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                1
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Connect Your Systems</h3>
              <p className="text-gray-600 text-lg">
                Link your email, Slack, CRM, and other tools in minutes. No complex setup required.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                2
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">AI Learns Your Workflow</h3>
              <p className="text-gray-600 text-lg">
                WorkRepo AI understands how your team operates and adapts to your process.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                3
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Watch It Work</h3>
              <p className="text-gray-600 text-lg">
                Tickets get tracked, follow-ups happen automatically, and your team stays aligned.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-gray-50 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              What operations teams are saying
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl border border-gray-200">
              <div className="text-yellow-500 text-2xl mb-4">★★★★★</div>
              <p className="text-gray-700 mb-6 text-lg">
                We went from losing 2-3 tickets per week to zero. WorkRepo AI caught everything we would have missed.
              </p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gray-200 rounded-full"></div>
                <div>
                  <div className="font-semibold text-gray-900">Sarah Chen</div>
                  <div className="text-sm text-gray-500">Operations Manager</div>
                </div>
              </div>
            </div>
            <div className="bg-white p-8 rounded-xl border border-gray-200">
              <div className="text-yellow-500 text-2xl mb-4">★★★★★</div>
              <p className="text-gray-700 mb-6 text-lg">
                Our team saved 8 hours per week on manual tracking. That&apos;s real time back to focus on client work.
              </p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gray-200 rounded-full"></div>
                <div>
                  <div className="font-semibold text-gray-900">Michael Torres</div>
                  <div className="text-sm text-gray-500">Agency Owner</div>
                </div>
              </div>
            </div>
            <div className="bg-white p-8 rounded-xl border border-gray-200">
              <div className="text-yellow-500 text-2xl mb-4">★★★★★</div>
              <p className="text-gray-700 mb-6 text-lg">
                The dashboard gives us visibility we never had before. Everyone knows exactly what&apos;s happening.
              </p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gray-200 rounded-full"></div>
                <div>
                  <div className="font-semibold text-gray-900">Jessica Park</div>
                  <div className="text-sm text-gray-500">VP of Operations</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Common questions
            </h2>
          </div>
          <div className="space-y-6">
            <div className="bg-white p-8 rounded-xl border border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-3">How long does setup take?</h3>
              <p className="text-gray-600 text-lg">
                Most teams are up and running in under 30 minutes. Connect your tools, configure basic workflows, and you&apos;re done.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl border border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Do you integrate with our existing tools?</h3>
              <p className="text-gray-600 text-lg">
                Yes. WorkRepo AI connects with Slack, email, most CRMs, and can pull from any system via API or webhook.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl border border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-3">What if our workflow is unique?</h3>
              <p className="text-gray-600 text-lg">
                WorkRepo AI adapts to your process, not the other way around. Custom workflows, routing rules, and automations are all supported.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl border border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Is our data secure?</h3>
              <p className="text-gray-600 text-lg">
                Absolutely. SOC 2 Type II certified, end-to-end encryption, and we never train models on your data.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Lead Capture Form */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Get started with WorkRepo AI
            </h2>
            <p className="text-xl text-gray-600">
              Book a demo and see how we can transform your operations workflow
            </p>
          </div>
          <form className="bg-gray-50 p-8 rounded-2xl border border-gray-200">
            <div className="space-y-6">
              <div>
                <label htmlFor="fullName" className="block text-sm font-semibold text-gray-900 mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="John Smith"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-gray-900 mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="john@company.com"
                />
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-semibold text-gray-900 mb-2">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="(555) 123-4567"
                />
              </div>
              <div>
                <label htmlFor="company" className="block text-sm font-semibold text-gray-900 mb-2">
                  Company Name *
                </label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Your Company Inc."
                />
              </div>
              <div>
                <label htmlFor="teamSize" className="block text-sm font-semibold text-gray-900 mb-2">
                  Operations Team Size
                </label>
                <select
                  id="teamSize"
                  name="teamSize"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Select team size</option>
                  <option value="1-5">1-5 people</option>
                  <option value="6-10">6-10 people</option>
                  <option value="11-25">11-25 people</option>
                  <option value="26-50">26-50 people</option>
                  <option value="51+">51+ people</option>
                </select>
              </div>
              <button
                type="submit"
                className="w-full bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg"
              >
                Book Your Demo
              </button>
              <p className="text-sm text-gray-500 text-center">
                We&apos;ll respond within 24 hours to schedule your personalized demo
              </p>
            </div>
            {/* TODO: Connect to CRM/email service */}
          </form>
        </div>
      </section>

      {/* CTA Footer */}
      <section className="py-24 bg-gradient-to-br from-blue-600 to-blue-700 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl lg:text-6xl font-bold text-white mb-6">
            Ready to stop losing track?
          </h2>
          <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
            Join operations teams who&apos;ve saved hundreds of hours and eliminated missed follow-ups completely.
          </p>
          <button className="bg-white text-blue-600 px-10 py-5 rounded-lg text-xl font-bold hover:bg-gray-50 transition-colors shadow-xl">
            Book a Demo
          </button>
          <p className="text-blue-100 mt-6">14-day free trial · No credit card required</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <div className="text-2xl font-bold text-white mb-4">WorkRepo AI</div>
          <p className="mb-8">Operations intelligence for modern teams</p>
          <div className="flex justify-center gap-8 text-sm">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
          </div>
          <p className="mt-8 text-sm">© 2026 WorkRepo AI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
