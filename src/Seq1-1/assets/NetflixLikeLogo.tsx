// src/assets/NetflixLikeLogo.tsx
export const NetflixLikeLogo: React.FC<{width?: number; height?: number}> = ({
                                                                                 width = 220,
                                                                                 height = 80,
                                                                             }) => {
    return (
        <svg width={width} height={height} viewBox="0 0 220 80">
            <rect x="0" y="0" width="220" height="80" fill="#000" rx="8" />
            <text
                x="30"
                y="54"
                fill="#ef4444"
                fontSize="40"
                fontWeight="bold"
                fontFamily="system-ui"
            >
                STREAM
            </text>
        </svg>
    );
};
