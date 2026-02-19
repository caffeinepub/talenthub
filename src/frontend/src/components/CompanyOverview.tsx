export function CompanyOverview() {
  return (
    <section className="py-16 lg:py-24 bg-gradient-to-b from-gray-900 to-gray-950 dark:from-black dark:to-gray-950 text-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-heading text-3xl lg:text-5xl font-bold mb-4">Why Choose TalentHub?</h2>
          <p className="font-body text-lg text-white/70 max-w-2xl mx-auto">
            India's most trusted recruitment partner, connecting talent with opportunity across the nation
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="group relative bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8 hover:bg-white/10 hover:scale-105 transition-all duration-300">
            <div className="absolute inset-0 bg-gradient-to-br from-electric-blue/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative">
              <div className="mb-6 flex justify-center">
                <img
                  src="/assets/generated/feature-network.dim_96x96.png"
                  alt="Pan-India Network"
                  className="w-20 h-20 lg:w-24 lg:h-24"
                />
              </div>
              <h3 className="font-heading text-xl lg:text-2xl font-bold mb-3 text-center">Pan-India Network</h3>
              <p className="font-body text-white/70 text-center leading-relaxed">
                Access opportunities across all major cities and industries throughout India with our extensive employer
                network
              </p>
            </div>
          </div>

          <div className="group relative bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8 hover:bg-white/10 hover:scale-105 transition-all duration-300">
            <div className="absolute inset-0 bg-gradient-to-br from-electric-blue/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative">
              <div className="mb-6 flex justify-center">
                <img
                  src="/assets/generated/feature-matching.dim_96x96.png"
                  alt="Personalized Matching"
                  className="w-20 h-20 lg:w-24 lg:h-24"
                />
              </div>
              <h3 className="font-heading text-xl lg:text-2xl font-bold mb-3 text-center">Personalized Matching</h3>
              <p className="font-body text-white/70 text-center leading-relaxed">
                Our expert team carefully matches your skills and aspirations with the right opportunities for your
                career growth
              </p>
            </div>
          </div>

          <div className="group relative bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8 hover:bg-white/10 hover:scale-105 transition-all duration-300">
            <div className="absolute inset-0 bg-gradient-to-br from-electric-blue/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative">
              <div className="mb-6 flex justify-center">
                <img
                  src="/assets/generated/feature-guidance.dim_96x96.png"
                  alt="Career Guidance"
                  className="w-20 h-20 lg:w-24 lg:h-24"
                />
              </div>
              <h3 className="font-heading text-xl lg:text-2xl font-bold mb-3 text-center">Career Guidance</h3>
              <p className="font-body text-white/70 text-center leading-relaxed">
                Receive professional guidance and support throughout your job search journey from application to
                placement
              </p>
            </div>
          </div>
        </div>

        {/* Mission Statement */}
        <div className="max-w-4xl mx-auto mb-16 text-center">
          <p className="font-body text-lg lg:text-xl text-white/80 leading-relaxed">
            With a strong presence across India's major metros and tier-2 cities, TalentHub has been the bridge between
            talented professionals and leading organizations for over a decade. Our deep understanding of the Indian job
            market, combined with personalized service, ensures that every candidate finds not just a job, but the right
            career opportunity.
          </p>
        </div>

        {/* Value Points */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all duration-300">
            <div className="mb-4 flex justify-center">
              <img
                src="/assets/generated/value-expertise.dim_48x48.png"
                alt="Industry Expertise"
                className="w-12 h-12"
              />
            </div>
            <h4 className="font-heading text-lg font-semibold mb-2 text-center">Industry Expertise</h4>
            <p className="font-body text-sm text-white/70 text-center">
              Specialized knowledge across IT, Finance, Healthcare, Manufacturing, and more
            </p>
          </div>

          <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all duration-300">
            <div className="mb-4 flex justify-center">
              <img
                src="/assets/generated/value-turnaround.dim_48x48.png"
                alt="Fast Turnaround"
                className="w-12 h-12"
              />
            </div>
            <h4 className="font-heading text-lg font-semibold mb-2 text-center">Fast Turnaround</h4>
            <p className="font-body text-sm text-white/70 text-center">
              Quick response times and efficient placement process to accelerate your career
            </p>
          </div>

          <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all duration-300">
            <div className="mb-4 flex justify-center">
              <img
                src="/assets/generated/value-secure.dim_48x48.png"
                alt="Confidential & Secure"
                className="w-12 h-12"
              />
            </div>
            <h4 className="font-heading text-lg font-semibold mb-2 text-center">Confidential & Secure</h4>
            <p className="font-body text-sm text-white/70 text-center">
              Your information is handled with utmost confidentiality and security
            </p>
          </div>

          <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all duration-300">
            <div className="mb-4 flex justify-center">
              <img
                src="/assets/generated/value-support.dim_48x48.png"
                alt="Post-Placement Support"
                className="w-12 h-12"
              />
            </div>
            <h4 className="font-heading text-lg font-semibold mb-2 text-center">Post-Placement Support</h4>
            <p className="font-body text-sm text-white/70 text-center">
              Continued support even after placement to ensure smooth career transition
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
