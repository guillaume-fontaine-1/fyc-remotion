// src/assets/MicroserviceSvg.tsx
type MicroProps = {
    label: string;
    width?: number;
    height?: number;
};

export const MicroserviceSvg: React.FC<MicroProps> = ({
                                                          label,
                                                          width = 160,
                                                          height = 120,
                                                      }) => {
    return (
        <svg width={width} height={height} viewBox="0 0 160 120">
            <rect
                x="8"
                y="8"
                width="144"
                height="104"
                rx="16"
                fill="#0f172a"
                stroke="#38bdf8"
                strokeWidth="3"
            />
            <circle cx="32" cy="32" r="10" fill="#38bdf8" />
            <circle cx="64" cy="32" r="10" fill="#38bdf8" />
            <circle cx="96" cy="32" r="10" fill="#38bdf8" />
            <text
                x="16"
                y="82"
                fill="#e5e7eb"
                fontSize="16"
                fontFamily="system-ui"
            >
                {label}
            </text>
        </svg>
    );
};
