const Button = ({
  children,
  onClick,
  type = 'button',
  variant = 'primary',
  fullWidth = false,
  disabled = false,
  loading = false
}) => {
  const variants = {
    primary: 'bg-blue-600 hover:bg-blue-700 text-white border-blue-700 shadow-lg shadow-blue-600/30',
    secondary: 'bg-slate-600 hover:bg-slate-700 text-white border-slate-700 shadow-lg shadow-slate-600/30',
    outline: 'bg-transparent hover:bg-slate-50 text-slate-700 border-slate-300',
    danger: 'bg-red-600 hover:bg-red-700 text-white border-red-700 shadow-lg shadow-red-600/30'
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`
        px-6 py-3 rounded-lg border-2 font-bold text-sm
        transition-all duration-200
        disabled:opacity-50 disabled:cursor-not-allowed
        hover:translate-y-[-2px] hover:shadow-xl
        ${fullWidth ? 'w-full' : ''}
        ${variants[variant]}
      `}
    >
      {loading ? (
        <span className="flex items-center justify-center gap-2">
          <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
          Processando...
        </span>
      ) : children}
    </button>
  )
}

export default Button
