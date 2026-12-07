export function BotAvatar({ size = 40, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="bot-bg-grad" x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#818CF8" />
          <stop offset="55%" stopColor="#7C3AED" />
          <stop offset="100%" stopColor="#6D28D9" />
        </linearGradient>
        <linearGradient id="bot-head-grad" x1="18" y1="16" x2="46" y2="50" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#E9E5FF" />
        </linearGradient>
        <linearGradient id="bot-visor-grad" x1="20" y1="24" x2="44" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0F172A" />
          <stop offset="100%" stopColor="#1E1B4B" />
        </linearGradient>
      </defs>

      <circle cx="32" cy="32" r="30" fill="url(#bot-bg-grad)" />
      <circle cx="32" cy="32" r="29" stroke="rgba(255,255,255,0.28)" strokeWidth="2" />

      {/* Antenna */}
      <line x1="32" y1="12" x2="32" y2="18" stroke="#E0E7FF" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="32" cy="10.5" r="3" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="1.2" />

      {/* Headphones */}
      <rect x="12.5" y="26" width="6" height="14" rx="3" fill="#6366F1" stroke="#FFFFFF" strokeWidth="1.2" />
      <rect x="45.5" y="26" width="6" height="14" rx="3" fill="#6366F1" stroke="#FFFFFF" strokeWidth="1.2" />

      {/* Head */}
      <rect x="16.5" y="18" width="31" height="26" rx="11" fill="url(#bot-head-grad)" />

      {/* Visor */}
      <rect x="20" y="22.5" width="24" height="16.5" rx="7" fill="url(#bot-visor-grad)" />

      {/* Glowing Eyes */}
      <path d="M24.5 29.5C25.2 27.8 27.6 27.8 28.3 29.5" stroke="#38BDF8" strokeWidth="2.3" strokeLinecap="round" />
      <path d="M35.7 29.5C36.4 27.8 38.8 27.8 39.5 29.5" stroke="#38BDF8" strokeWidth="2.3" strokeLinecap="round" />

      {/* Smile */}
      <path d="M28.5 33.8C30 35.4 34 35.4 35.5 33.8" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />

      {/* Shoulders */}
      <path
        d="M21 51.5C22.4 46.8 26.7 44.5 32 44.5C37.3 44.5 41.6 46.8 43 51.5"
        fill="url(#bot-head-grad)"
      />
    </svg>
  );
}

export function RobotHeroIllustration({ className = "" }) {
  return (
    <svg
      viewBox="0 0 220 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="hero-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#A78BFA" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#6366F1" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hero-body" x1="75" y1="40" x2="145" y2="165" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#E4E0FF" />
        </linearGradient>
        <linearGradient id="hero-visor" x1="78" y1="54" x2="142" y2="96" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0F172A" />
          <stop offset="100%" stopColor="#1E1B4B" />
        </linearGradient>
        <linearGradient id="hero-accent" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#6366F1" />
          <stop offset="100%" stopColor="#7C3AED" />
        </linearGradient>
      </defs>

      <circle cx="110" cy="95" r="78" fill="url(#hero-glow)" />

      {/* Floating chat cards */}
      <g opacity="0.92">
        <rect x="16" y="42" width="44" height="28" rx="9" fill="#FFFFFF" fillOpacity="0.92" />
        <rect x="23" y="51" width="22" height="4" rx="2" fill="#818CF8" />
        <rect x="23" y="59" width="30" height="3.5" rx="1.75" fill="#CBD5E1" />
      </g>
      <g opacity="0.92">
        <rect x="160" y="54" width="46" height="30" rx="9" fill="#FFFFFF" fillOpacity="0.92" />
        <rect x="167" y="63" width="26" height="4" rx="2" fill="#7C3AED" />
        <rect x="167" y="71" width="32" height="3.5" rx="1.75" fill="#CBD5E1" />
      </g>

      {/* Antenna */}
      <line x1="110" y1="22" x2="110" y2="38" stroke="#E0E7FF" strokeWidth="4" strokeLinecap="round" />
      <circle cx="110" cy="19" r="6" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="2" />

      {/* Waving left arm */}
      <path
        d="M72 114C56 108 48 94 46 82"
        stroke="url(#hero-body)"
        strokeWidth="12"
        strokeLinecap="round"
      />
      <circle cx="45" cy="79" r="7.5" fill="#FFFFFF" />

      {/* Right arm */}
      <path
        d="M148 114C160 122 164 134 160 144"
        stroke="url(#hero-body)"
        strokeWidth="12"
        strokeLinecap="round"
      />
      <circle cx="159" cy="146" r="7" fill="#FFFFFF" />

      {/* Torso */}
      <rect x="78" y="102" width="64" height="54" rx="22" fill="url(#hero-body)" />
      <rect x="94" y="116" width="32" height="20" rx="8" fill="#EEF2FF" stroke="#C7D2FE" strokeWidth="1.5" />
      <circle cx="110" cy="126" r="5" fill="url(#hero-accent)" />

      {/* Headphones */}
      <rect x="61" y="56" width="12" height="32" rx="6" fill="url(#hero-accent)" stroke="#FFFFFF" strokeWidth="2" />
      <rect x="147" y="56" width="12" height="32" rx="6" fill="url(#hero-accent)" stroke="#FFFFFF" strokeWidth="2" />

      {/* Head */}
      <rect x="70" y="38" width="80" height="62" rx="24" fill="url(#hero-body)" />
      <rect x="79" y="48" width="62" height="40" rx="15" fill="url(#hero-visor)" />

      {/* Eyes & Smile */}
      <path d="M91 66C93 61 100 61 102 66" stroke="#38BDF8" strokeWidth="4" strokeLinecap="round" />
      <path d="M118 66C120 61 127 61 129 66" stroke="#38BDF8" strokeWidth="4" strokeLinecap="round" />
      <path d="M101 75C105 80 115 80 119 75" stroke="#38BDF8" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );
}

export function SidebarLogoMark({ size = 40, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Top antenna */}
      <rect x="29.5" y="7" width="5" height="7" rx="2.5" fill="#FFFFFF" />
      {/* Outer tech frame */}
      <path
        d="M17 20C17 16.6863 19.6863 14 23 14H41C44.3137 14 47 16.6863 47 20"
        stroke="#FFFFFF"
        strokeWidth="3.8"
        strokeLinecap="round"
      />
      <path
        d="M13 24V38M51 24V38"
        stroke="#FFFFFF"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      <path
        d="M18 44C19.5 48 24 50 32 50C40 50 44.5 48 46 44"
        stroke="#FFFFFF"
        strokeWidth="3.8"
        strokeLinecap="round"
      />
      {/* Cute inner face */}
      <rect x="20" y="21" width="24" height="20" rx="9" fill="#FFFFFF" />
      <circle cx="27" cy="29.5" r="2.6" fill="#5B3DF5" />
      <circle cx="37" cy="29.5" r="2.6" fill="#5B3DF5" />
      <path
        d="M28.5 34.5C30 36.2 34 36.2 35.5 34.5"
        stroke="#5B3DF5"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SidebarRobotMascot({ className = "" }) {
  return (
    <svg
      viewBox="0 0 220 185"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="sb-halo" cx="50%" cy="42%" r="48%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.34" />
          <stop offset="65%" stopColor="#C4B5FD" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="sb-shell" x1="75" y1="36" x2="145" y2="170" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#E6E2FF" />
        </linearGradient>
        <linearGradient id="sb-visor" x1="78" y1="54" x2="142" y2="96" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#091128" />
          <stop offset="100%" stopColor="#1B1854" />
        </linearGradient>
        <linearGradient id="sb-ear" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="100%" stopColor="#4338CA" />
        </linearGradient>
      </defs>

      {/* Halo behind robot */}
      <circle cx="110" cy="82" r="68" fill="url(#sb-halo)" />
      <circle cx="110" cy="76" r="46" stroke="rgba(255,255,255,0.22)" strokeWidth="1.5" />

      {/* 4-point sparkles */}
      <path d="M168 38L171 45L178 48L171 51L168 58L165 51L158 48L165 45L168 38Z" fill="#FFFFFF" fillOpacity="0.95" />
      <path d="M40 100L42 105L47 107L42 109L40 114L38 109L33 107L38 105L40 100Z" fill="#FFFFFF" fillOpacity="0.85" />
      <path d="M58 134L59.5 138L63.5 139.5L59.5 141L58 145L56.5 141L52.5 139.5L56.5 138L58 134Z" fill="#FFFFFF" fillOpacity="0.7" />

      {/* Antenna */}
      <line x1="104" y1="22" x2="107" y2="39" stroke="#E0E7FF" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="103" cy="20" r="5" fill="#FFFFFF" />

      {/* Left waving arm */}
      <path d="M77 116C62 118 52 109 47 97" stroke="url(#sb-shell)" strokeWidth="14" strokeLinecap="round" />
      <circle cx="45" cy="94" r="9" fill="#1E1B4B" />
      <path d="M41 90L39 85M45 88V83M49 90L52 85" stroke="#1E1B4B" strokeWidth="2.4" strokeLinecap="round" />

      {/* Right waving arm */}
      <path d="M143 116C158 118 168 109 173 97" stroke="url(#sb-shell)" strokeWidth="14" strokeLinecap="round" />
      <circle cx="175" cy="94" r="9" fill="#1E1B4B" />
      <path d="M171 90L168 85M175 88V83M179 90L181 85" stroke="#1E1B4B" strokeWidth="2.4" strokeLinecap="round" />

      {/* Torso */}
      <rect x="79" y="102" width="62" height="54" rx="22" fill="url(#sb-shell)" />
      {/* Neck shadow */}
      <rect x="92" y="99" width="36" height="7" rx="3.5" fill="#312E81" />
      {/* Chest pill */}
      <rect x="97" y="118" width="26" height="7" rx="3.5" fill="#3B82F6" />

      {/* Legs */}
      <rect x="86" y="150" width="18" height="22" rx="9" fill="url(#sb-shell)" />
      <rect x="116" y="150" width="18" height="22" rx="9" fill="url(#sb-shell)" />

      {/* Headphones */}
      <rect x="58" y="56" width="13" height="30" rx="6.5" fill="url(#sb-ear)" stroke="#FFFFFF" strokeWidth="1.5" />
      <rect x="149" y="56" width="13" height="30" rx="6.5" fill="url(#sb-ear)" stroke="#FFFFFF" strokeWidth="1.5" />

      {/* Head */}
      <rect x="68" y="38" width="84" height="63" rx="25" fill="url(#sb-shell)" />
      <rect x="78" y="48" width="64" height="42" rx="16" fill="url(#sb-visor)" />

      {/* Glowing Eyes & Smile */}
      <path d="M90 66C92.5 60 100.5 60 103 66" stroke="#38BDF8" strokeWidth="4.2" strokeLinecap="round" />
      <path d="M117 66C119.5 60 127.5 60 130 66" stroke="#38BDF8" strokeWidth="4.2" strokeLinecap="round" />
      <path d="M102 76C106 81 114 81 118 76" stroke="#38BDF8" strokeWidth="3.8" strokeLinecap="round" />
    </svg>
  );
}
