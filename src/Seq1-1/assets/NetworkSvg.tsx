// src/assets/NetworkSvg.tsx
export const NetworkSvg: React.FC<{width?: number; height?: number}> = ({
                                                                            width = 400,
                                                                            height = 260,
                                                                        }) => {
    const nodes = [
        {cx: 80, cy: 60},
        {cx: 200, cy: 40},
        {cx: 320, cy: 70},
        {cx: 90, cy: 180},
        {cx: 210, cy: 210},
        {cx: 320, cy: 170},
    ];

    return (
        <svg width={width} height={height} viewBox="0 0 400 260">
            <rect x="0" y="0" width="400" height="260" fill="none" />
            {/* liens */}
            <g stroke="#4b5563" strokeWidth={2}>
                <line x1="80" y1="60" x2="200" y2="40" />
                <line x1="200" y1="40" x2="320" y2="70" />
                <line x1="80" y1="60" x2="90" y2="180" />
                <line x1="200" y1="40" x2="210" y2="210" />
                <line x1="320" y1="70" x2="320" y2="170" />
                <line x1="90" y1="180" x2="210" y2="210" />
                <line x1="210" y1="210" x2="320" y2="170" />
            </g>
            {/* nodes */}
            {nodes.map((n, i) => (
                <circle key={i} cx={n.cx} cy={n.cy} r={16} fill="#38bdf8" />
            ))}
        </svg>
    );
};

