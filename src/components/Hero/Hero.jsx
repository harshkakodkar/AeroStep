import FloatingShoe from './FloatingShoe';

/**
 * Hero section component with headline and CTAs
 * @param {Object} props
 * @param {string} props.headline - Main headline text
 * @param {string} props.subtext - Subtext description
 */
function Hero({ 
  headline = "Step Into The Future", 
  subtext = "Experience next-generation footwear with adaptive nano-technology and quantum cushioning for unparalleled comfort and performance."
}) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 pt-20">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-4 py-12 md:py-24 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="text-center md:text-left">
            <div className="inline-flex items-center space-x-2 mb-6">
              <div className="h-6 w-1 bg-gradient-to-b from-cyan-400 to-purple-500 rounded-full"></div>
              <span className="text-cyan-400 font-semibold text-sm uppercase tracking-wider">
                Next-Gen Footwear
              </span>
            </div>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              {headline.split(' ').map((word, i) => (
                <span
                  key={i}
                  className={`block ${i === headline.split(' ').length - 1 ? 'gradient-text' : ''}`}
                >
                  {word}
                </span>
              ))}
            </h1>
            
            <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl">
              {subtext}
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <button className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-semibold rounded-full hover:shadow-2xl hover:shadow-cyan-500/30 transition-all duration-300 transform hover:scale-105">
                Explore Collection
                <span className="ml-2 text-lg">→</span>
              </button>
              
              <button className="px-8 py-4 border-2 border-cyan-500/30 text-white font-semibold rounded-full hover:bg-cyan-500/10 transition-all duration-300">
                Watch Demo
                <span className="ml-2 text-lg">▸</span>
              </button>
            </div>
            
            {/* Stats */}
            <div className="mt-16 grid grid-cols-3 gap-6 max-w-md">
              {[
                { value: '98%', label: 'Energy Return' },
                { value: '42%', label: 'Lighter' },
                { value: '∞', label: 'Adaptive Fit' },
              ].map((stat, i) => (
                <div key={i} className="text-center">
                  <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                  <div className="text-sm text-gray-400">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Floating Shoe Illustration */}
          <div className="relative">
            <FloatingShoe />
          </div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-cyan-500/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-cyan-400 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
}

export default Hero;    