export function HeroSection() {
  return (
    <section className="relative min-h-[600px] lg:min-h-[700px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/generated/hero-bg.dim_1920x800.png"
          alt="Professional recruitment"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-background" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-16 lg:py-24">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold mb-6 tracking-tight">
            Shape Your Career
          </h1>
          <p className="font-body text-lg sm:text-xl lg:text-2xl mb-12 text-white/90 max-w-2xl mx-auto">
            Connect with India's leading employers and unlock opportunities that match your aspirations
          </p>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 lg:gap-8 mt-16">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 lg:p-8 border border-white/20 hover:bg-white/15 transition-all duration-300">
              <div className="flex justify-center mb-4">
                <img
                  src="/assets/generated/icon-companies.dim_64x64.png"
                  alt="Companies"
                  className="w-12 h-12 lg:w-16 lg:h-16"
                />
              </div>
              <div className="text-3xl lg:text-4xl font-bold text-electric-blue mb-2">500+</div>
              <div className="text-sm lg:text-base text-white/80">Partner Companies</div>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 lg:p-8 border border-white/20 hover:bg-white/15 transition-all duration-300">
              <div className="flex justify-center mb-4">
                <img
                  src="/assets/generated/icon-placements.dim_64x64.png"
                  alt="Placements"
                  className="w-12 h-12 lg:w-16 lg:h-16"
                />
              </div>
              <div className="text-3xl lg:text-4xl font-bold text-electric-blue mb-2">10K+</div>
              <div className="text-sm lg:text-base text-white/80">Successful Placements</div>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 lg:p-8 border border-white/20 hover:bg-white/15 transition-all duration-300">
              <div className="flex justify-center mb-4">
                <img
                  src="/assets/generated/icon-success.dim_64x64.png"
                  alt="Success Rate"
                  className="w-12 h-12 lg:w-16 lg:h-16"
                />
              </div>
              <div className="text-3xl lg:text-4xl font-bold text-electric-blue mb-2">95%</div>
              <div className="text-sm lg:text-base text-white/80">Success Rate</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
