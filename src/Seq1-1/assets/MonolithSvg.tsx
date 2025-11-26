// src/assets/MonolithSvg.tsx

type SvgProps = {
    width?: number;
    height?: number;
};

export const MonolithSvg: React.FC<SvgProps> = ({width = 400, height = 300}) => {
    return (
        <svg width={width} height={height} viewBox="0 0 400 300">
            <defs>
                <linearGradient id="monoGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#1e293b" />
                    <stop offset="100%" stopColor="#0f172a" />
                </linearGradient>
            </defs>
            <rect
                x="20"
                y="20"
                width="360"
                height="260"
                rx="24"
                fill="url(#monoGrad)"
                stroke="#334155"
                strokeWidth="3"
            />
            {/* UI */}
            <rect x="40" y="40" width="320" height="60" rx="12" fill="#38bdf8" />
            <text x="60" y="78" fill="#0f172a" fontSize="24" fontFamily="system-ui">
                Interface
            </text>
            {/* Business */}
            <rect x="40" y="120" width="320" height="80" rx="12" fill="#22c55e" />
            <text x="60" y="168" fill="#052e16" fontSize="24" fontFamily="system-ui">
                Logique métier
            </text>
            {/* Data */}
            <rect x="40" y="220" width="320" height="40" rx="12" fill="#f97316" />
            <text x="60" y="248" fill="#431407" fontSize="22" fontFamily="system-ui">
                Accès aux données
            </text>
        </svg>
    );
};
