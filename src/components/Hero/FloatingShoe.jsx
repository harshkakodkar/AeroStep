/**
 * Animated floating shoe illustration for hero section
 * @param {Object} props
 * @param {string} props.className - Additional CSS classes
 */
function FloatingShoe({ className = '' }) {
  return (
    <div className={`relative ${className}`}>
      {/* Main Shoe Container */}
      <div className="relative w-64 h-64 md:w-96 md:h-96 mx-auto">
        {/* Glow effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-purple-600/20 rounded-full blur-3xl animate-pulse"></div>
        
        {/* Shoe Illustration */}
        <div className="relative z-10 w-full h-full flex items-center justify-center">
          <div className="relative w-48 h-32 md:w-72 md:h-48">
            {/* Shoe Base */}
            <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl transform rotate-12 shadow-2xl"></div>
            
            {/* Shoe Details */}
            <div className="absolute top-4 left-6 w-36 h-20 md:w-56 md:h-28 bg-gradient-to-r from-cyan-700/30 to-purple-700/30 rounded-2xl transform rotate-6 border border-cyan-500/30"></div>
            
            {/* Glowing Accents */}
            <div className="absolute bottom-8 right-8 w-12 h-4 md:w-16 md:h-6 bg-cyan-400 rounded-full blur-sm animate-pulse"></div>
            <div className="absolute top-12 left-4 w-8 h-2 md:w-12 md:h-3 bg-purple-400 rounded-full blur-sm animate-pulse delay-300"></div>
            
            {/* Laces */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 md:w-36 space-y-1">
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className="h-0.5 bg-gradient-to-r from-gray-400 to-gray-300 rounded-full"
                ></div>
              ))}
            </div>
          </div>
        </div>
        
        {/* Floating Particles */}
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 md:w-3 md:h-3 bg-gradient-to-r from-cyan-400 to-purple-400 rounded-full animate-float"
            style={{
              top: `${20 + i * 15}%`,
              left: `${10 + i * 15}%`,
              animationDelay: `${i * 0.5}s`,
            }}
          ></div>
        ))}
      </div>
    </div>
  );
}

export default FloatingShoe;