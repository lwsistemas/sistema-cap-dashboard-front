import { useThemeStore } from '../../stores/themeStore'

const Card = ({ title, children, className = '', variant = 'default' }) => {
  const theme = useThemeStore((state) => state.theme)

  const variantStyles = {
    default: theme === 'dark'
      ? 'bg-slate-800 border-slate-700 text-white'
      : 'bg-white border-gray-200 text-gray-900',
    primary: 'bg-gradient-to-br from-blue-600 to-blue-700 border-blue-500 text-white',
    success: 'bg-gradient-to-br from-emerald-600 to-emerald-700 border-emerald-500 text-white',
    warning: 'bg-gradient-to-br from-amber-600 to-amber-700 border-amber-500 text-white',
    dark: 'bg-slate-800 border-slate-700 text-white'
  }

  const getTitleStyles = () => {
    if (variant === 'default') {
      return theme === 'dark'
        ? 'text-slate-400 border-b border-slate-700'
        : 'text-gray-600 border-b border-gray-200'
    }
    return 'text-white/80 border-b border-white/20'
  }

  return (
    <div className={`
      rounded-xl shadow-lg border-2 p-6
      transition-all duration-300
      hover:shadow-2xl hover:-translate-y-1
      ${variantStyles[variant]}
      ${className}
    `}>
      {title && (
        <h3 className={`
          text-sm font-bold uppercase tracking-wider mb-4 pb-2
          ${getTitleStyles()}
        `}>
          {title}
        </h3>
      )}
      {children}
    </div>
  )
}

export default Card
