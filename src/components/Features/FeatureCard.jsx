/**
 * Feature card component with neon icon
 * @param {Object} props
 * @param {string} props.title - Feature title
 * @param {string} props.description - Feature description
 * @param {ReactNode} props.icon - Icon component
 * @param {string} props.color - Color theme (cyan, purple, green, pink, orange, blue)
 */
function FeatureCard({ title, description, icon, color = 'cyan' }) {
  const colorClasses = {
    cyan: 'from-cyan-400 to-cyan-600',
    purple: 'from-purple-400 to-purple-600',
    green: 'from-emerald-400 to-emerald-600',
    pink: 'from-pink-400 to-pink-600',
    orange: 'from-orange-400 to-orange-600',
    blue: 'from-blue-400 to-blue-600',
  };

  const bgColorClasses = {
    cyan: 'bg-cyan-500/5 border-cyan-500/20',
    purple: 'bg-purple-500/5 border-purple-500/20',
    green: 'bg-emerald-500/5 border-emerald-500/20',
    pink: 'bg-pink-500/5 border-pink-500/20',
    orange: 'bg-orange-500/5 border-orange-500/20',
    blue: 'bg-blue-500/5 border-blue-500/20',
  };

  return (
    <div className={`p-6 rounded-2xl border ${bgColorClasses[color]} backdrop-blur-sm transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-${color.split('-')[0]}-500/20 group`}>
      {/* Icon Container */}
      <div className="relative mb-6">
        <div className={`absolute inset-0 bg-gradient-to-br ${colorClasses[color]} rounded-xl blur-lg opacity-50 group-hover:opacity-70 transition-opacity`}></div>
        <div className="relative w-16 h-16 flex items-center justify-center bg-gray-900/80 rounded-xl border border-gray-700/50">
          {icon}
        </div>
      </div>
      
      {/* Content */}
      <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
      <p className="text-gray-400 leading-relaxed">{description}</p>
      
      {/* Glowing Bottom Bar */}
      <div className="mt-6 h-1 w-12 bg-gradient-to-r from-transparent via-current to-transparent opacity-50 group-hover:opacity-100 transition-opacity"></div>
    </div>
  );
}

export default FeatureCard;