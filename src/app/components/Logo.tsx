export function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <svg 
        width="40" 
        height="40" 
        viewBox="0 0 40 40" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        className="transition-transform hover:scale-105"
      >
        <defs>
          <linearGradient id="auraGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8B5CF6" />
            <stop offset="100%" stopColor="#EC4899" />
          </linearGradient>
        </defs>
        <circle cx="20" cy="20" r="18" fill="url(#auraGradient)" opacity="0.1"/>
        <path 
          d="M20 8L24 18H16L20 8Z" 
          fill="url(#auraGradient)"
        />
        <path 
          d="M12 22L16 32H8L12 22Z" 
          fill="url(#auraGradient)"
          opacity="0.8"
        />
        <path 
          d="M28 22L32 32H24L28 22Z" 
          fill="url(#auraGradient)"
          opacity="0.8"
        />
        <circle cx="20" cy="20" r="3" fill="url(#auraGradient)"/>
      </svg>
      <span className="text-2xl tracking-wider bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
        AURA
      </span>
    </div>
  );
}
