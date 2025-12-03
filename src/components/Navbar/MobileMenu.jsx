/**
 * Mobile menu component for responsive navigation
 * @param {Object} props
 * @param {boolean} props.isOpen - Whether menu is open
 * @param {function} props.onClose - Function to close menu
 * @param {Array} props.links - Array of navigation links
 */
function MobileMenu({ isOpen, onClose, links }) {
  return (
    <div
      className={`md:hidden fixed inset-0 z-40 transition-all duration-500 ${
        isOpen
          ? 'opacity-100 pointer-events-auto'
          : 'opacity-0 pointer-events-none'
      }`}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-gray-900/95 backdrop-blur-lg"
        onClick={onClose}
      ></div>
      
      {/* Menu Content */}
      <div
        className={`absolute top-0 right-0 w-3/4 max-w-sm h-full bg-gradient-to-br from-gray-900 to-gray-800 border-l border-cyan-500/30 transform transition-transform duration-500 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="p-8 pt-20">
          <div className="mb-10">
            <div className="text-3xl font-bold text-white mb-2">AeroStep</div>
            <div className="h-1 w-20 bg-gradient-to-r from-cyan-400 to-purple-500"></div>
          </div>
          
          <nav className="space-y-6">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={onClose}
                className="block text-xl text-gray-300 hover:text-cyan-400 transition-colors duration-300 py-2 border-b border-gray-700/50"
              >
                {link.name}
              </a>
            ))}
          </nav>
          
          <div className="mt-12">
            <button className="w-full py-4 bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-cyan-500/30 transition-all duration-300">
              Pre-Order Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MobileMenu;