export function VikingImagePlaceholder({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 400 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Imagen no encontrada"
    >
      {/* Fondo con textura de piedra */}
      <rect width="400" height="400" fill="#1a1a1a" />
      <rect width="400" height="400" fill="url(#stone-texture)" opacity="0.3" />

      {/* Patrón de textura */}
      <defs>
        <pattern id="stone-texture" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
          <circle cx="5" cy="5" r="2" fill="#2a2a2a" opacity="0.5" />
          <circle cx="25" cy="15" r="1.5" fill="#2a2a2a" opacity="0.4" />
          <circle cx="15" cy="30" r="2.5" fill="#2a2a2a" opacity="0.6" />
        </pattern>

        {/* Gradiente dorado */}
        <linearGradient id="gold-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#d4af37" />
          <stop offset="50%" stopColor="#f4d03f" />
          <stop offset="100%" stopColor="#c9a961" />
        </linearGradient>
      </defs>

      {/* Borde de runas */}
      <rect x="20" y="20" width="360" height="360" fill="none" stroke="url(#gold-gradient)" strokeWidth="2" />
      <rect
        x="25"
        y="25"
        width="350"
        height="350"
        fill="none"
        stroke="url(#gold-gradient)"
        strokeWidth="1"
        opacity="0.6"
      />

      {/* Marco vikingo con esquinas decoradas */}
      <g stroke="url(#gold-gradient)" strokeWidth="2" fill="none">
        {/* Esquinas superiores */}
        <path d="M 40 40 L 80 40 M 40 40 L 40 80" strokeLinecap="round" />
        <path d="M 360 40 L 320 40 M 360 40 L 360 80" strokeLinecap="round" />
        {/* Esquinas inferiores */}
        <path d="M 40 360 L 80 360 M 40 360 L 40 320" strokeLinecap="round" />
        <path d="M 360 360 L 320 360 M 360 360 L 360 320" strokeLinecap="round" />
      </g>

      {/* Símbolo de escudo vikingo central */}
      <g transform="translate(200, 180)">
        {/* Escudo principal */}
        <ellipse cx="0" cy="0" rx="70" ry="75" fill="#2a2a2a" stroke="url(#gold-gradient)" strokeWidth="3" />

        {/* Cruz nórdica en el escudo */}
        <line x1="0" y1="-60" x2="0" y2="60" stroke="url(#gold-gradient)" strokeWidth="8" />
        <line x1="-55" y1="0" x2="55" y2="0" stroke="url(#gold-gradient)" strokeWidth="8" />

        {/* Detalles decorativos */}
        <circle cx="0" cy="0" r="15" fill="none" stroke="url(#gold-gradient)" strokeWidth="2" />
        <circle cx="0" cy="0" r="8" fill="url(#gold-gradient)" />
      </g>

      {/* Símbolo de imagen rota - X estilizada */}
      <g transform="translate(200, 280)" opacity="0.8">
        <line x1="-25" y1="-25" x2="25" y2="25" stroke="url(#gold-gradient)" strokeWidth="3" strokeLinecap="round" />
        <line x1="25" y1="-25" x2="-25" y2="25" stroke="url(#gold-gradient)" strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* Runas decorativas en los bordes */}
      <g fill="url(#gold-gradient)" opacity="0.6" fontSize="20" fontFamily="serif" fontWeight="bold">
        <text x="200" y="50" textAnchor="middle">
          ᚱ ᚢ ᚾ ᚨ
        </text>
        <text x="200" y="370" textAnchor="middle">
          ᚹ ᛁ ᚲ ᛁ ᛜ ᚷ
        </text>
      </g>

      {/* Texto de imagen no encontrada */}
      <g>
        <text
          x="200"
          y="340"
          textAnchor="middle"
          fill="url(#gold-gradient)"
          fontSize="16"
          fontFamily="serif"
          fontWeight="bold"
        >
          IMAGEN NO ENCONTRADA
        </text>
      </g>
    </svg>
  )
}
