// src/assets/MonolithSvg.tsx

type SvgProps = {
    width?: number;
    height?: number;
    stroke?: string;
    shiny?: number;
};

export const MonolithSvg: React.FC<SvgProps> = ({
    width = 400,
    height = 300,
    stroke = '#334155',
    shiny = 0,
}) => {
    const filterId = "glow";
    return (
        <svg width={width} height={height} viewBox="0 0 400 300">
            <defs>
                <linearGradient id="monoGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#1e293b" />
                    <stop offset="100%" stopColor="#0f172a" />
                </linearGradient>
                <filter id={filterId} x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur in="SourceGraphic" stdDeviation="12" result="blur" />
                    <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                    </feMerge>
                </filter>
            </defs>
            <rect
                x="20"
                y="20"
                width="360"
                height="260"
                rx="24"
                fill="url(#monoGrad)"
                stroke={stroke}
                strokeWidth="3"
                filter={shiny == 1 ? `url(#${filterId})` : 'none'}
            />
            {/* UI */}
            <rect x="40" y="40" width="320" height="60" rx="12" fill="#38bdf8"
                  filter={shiny == 2 ? `url(#${filterId})` : 'none'} />
            <text x="60" y="78" fill="#0f172a" fontSize="24" fontFamily="system-ui">
                Interface
            </text>
            {/* Business */}
            <rect x="40" y="120" width="320" height="80" rx="12" fill="#22c55e"
                  filter={shiny == 3 ? `url(#${filterId})` : 'none'} />
            <text x="60" y="168" fill="#052e16" fontSize="24" fontFamily="system-ui">
                Logique métier
            </text>
            {/* Data */}
            <rect x="40" y="220" width="320" height="40" rx="12" fill="#f97316"
                  filter={shiny == 4 ? `url(#${filterId})` : 'none'} />
            <text x="60" y="248" fill="#431407" fontSize="22" fontFamily="system-ui">
                Accès aux données
            </text>
        </svg>
    );
};
