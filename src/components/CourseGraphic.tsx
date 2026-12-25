import type { CourseId } from '../types/academy';

interface CourseGraphicProps {
  courseId: CourseId;
  alt: string;
}

/**
 * Tailored vector science artwork for each course card.
 * Keeps visual identity cohesive with the deep navy / royal blue / orange palette.
 */
export function CourseGraphic({ courseId, alt }: CourseGraphicProps) {
  if (courseId === 'mht-cet') {
    return (
      <div className="relative h-48 w-full overflow-hidden bg-gradient-to-br from-[#101D3A] via-[#173068] to-[#245BDB]" role="img" aria-label={alt}>
        <div className="bg-science-grid absolute inset-0 opacity-45" />
        <svg viewBox="0 0 400 192" className="relative h-full w-full" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="cetBeam" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.1" />
              <stop offset="50%" stopColor="#4285FF" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#FF8A32" stopOpacity="0.9" />
            </linearGradient>
          </defs>
          <circle cx="290" cy="40" r="88" fill="#4285FF" fillOpacity="0.16" />
          {/* Optical prism beam */}
          <line x1="28" y1="114" x2="165" y2="96" stroke="#FFFFFF" strokeOpacity="0.65" strokeWidth="2.5" />
          <polygon points="196,42 252,140 140,140" fill="#4285FF" fillOpacity="0.22" stroke="#93B8FF" strokeWidth="2" />
          <line x1="224" y1="92" x2="380" y2="62" stroke="#4285FF" strokeWidth="2.5" strokeOpacity="0.9" />
          <line x1="230" y1="102" x2="380" y2="104" stroke="#93B8FF" strokeWidth="2" strokeOpacity="0.7" />
          <line x1="236" y1="112" x2="380" y2="146" stroke="#FF8A32" strokeWidth="2.2" strokeOpacity="0.9" />
          {/* Hexagonal molecule ring */}
          <g transform="translate(88, 66)" stroke="#93B8FF" strokeOpacity="0.5" strokeWidth="1.5">
            <polygon points="0,-18 16,-9 16,9 0,18 -16,9 -16,-9" fill="#FFFFFF" fillOpacity="0.06" />
            <circle cx="0" cy="-18" r="2.8" fill="#FF8A32" stroke="none" />
          </g>
          {/* Sinusoidal wave */}
          <path d="M 24 162 Q 70 138, 116 162 T 208 162 T 300 162 T 386 162" stroke="url(#cetBeam)" strokeWidth="1.6" strokeOpacity="0.65" />
        </svg>
      </div>
    );
  }

  if (courseId === 'jee') {
    return (
      <div className="relative h-48 w-full overflow-hidden bg-gradient-to-br from-[#0B1429] via-[#132652] to-[#1D48A8]" role="img" aria-label={alt}>
        <div className="bg-science-grid absolute inset-0 opacity-45" />
        <svg viewBox="0 0 400 192" className="relative h-full w-full" fill="none" aria-hidden="true">
          <circle cx="206" cy="96" r="88" fill="#4285FF" fillOpacity="0.14" />
          {/* Parabolic motion arcs */}
          <path d="M 28 166 Q 198 16 372 162" stroke="#4285FF" strokeOpacity="0.45" strokeWidth="1.8" strokeDasharray="5 5" />
          {/* Precision Gyroscope / Orbital Spheres */}
          <circle cx="200" cy="96" r="62" stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="1.4" />
          <ellipse cx="200" cy="96" rx="76" ry="26" transform="rotate(-22 200 96)" stroke="#93B8FF" strokeWidth="2" />
          <ellipse cx="200" cy="96" rx="76" ry="26" transform="rotate(28 200 96)" stroke="#4285FF" strokeWidth="2" />
          <ellipse cx="200" cy="96" rx="28" ry="68" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="1.4" />
          {/* Vector arrow */}
          <line x1="200" y1="96" x2="296" y2="52" stroke="#FF8A32" strokeWidth="2.4" />
          <circle cx="296" cy="52" r="5" fill="#FF8A32" />
          <circle cx="136" cy="122" r="4.5" fill="#4285FF" />
          <circle cx="200" cy="96" r="11" fill="#101D3A" stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="200" cy="96" r="4.5" fill="#4285FF" />
        </svg>
      </div>
    );
  }

  return (
    <div className="relative h-48 w-full overflow-hidden bg-gradient-to-br from-[#101D3A] via-[#15356B] to-[#245BDB]" role="img" aria-label={alt}>
      <div className="bg-science-grid absolute inset-0 opacity-45" />
      <svg viewBox="0 0 400 192" className="relative h-full w-full" fill="none" aria-hidden="true">
        <circle cx="116" cy="96" r="76" fill="#4285FF" fillOpacity="0.16" />
        <circle cx="296" cy="96" r="70" fill="#FF8A32" fillOpacity="0.09" />
        {/* Horizontal DNA Double Helix */}
        <path
          d="M 28 66 C 84 146, 140 46, 196 126 C 252 146, 308 46, 372 126"
          stroke="#4285FF"
          strokeWidth="2.6"
        />
        <path
          d="M 28 126 C 84 46, 140 146, 196 66 C 252 46, 308 146, 372 66"
          stroke="#FFFFFF"
          strokeOpacity="0.72"
          strokeWidth="2.2"
        />
        {/* Base-pair connectors */}
        {[64, 96, 128, 160, 228, 260, 292, 324].map((x, idx) => (
          <g key={x}>
            <line
              x1={x}
              y1={idx % 2 === 0 ? 74 : 66}
              x2={x}
              y2={idx % 2 === 0 ? 118 : 126}
              stroke="#93B8FF"
              strokeOpacity="0.6"
              strokeWidth="1.6"
            />
            <circle cx={x} cy={idx % 2 === 0 ? 74 : 126} r="3.2" fill={idx === 2 || idx === 6 ? '#FF8A32' : '#4285FF'} />
          </g>
        ))}
        {/* Cell rings */}
        <circle cx="196" cy="96" r="56" stroke="#FFFFFF" strokeOpacity="0.14" strokeDasharray="4 5" />
      </svg>
    </div>
  );
}
