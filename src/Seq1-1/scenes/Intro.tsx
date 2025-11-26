// src/scenes/Intro.tsx
import {useCurrentFrame, interpolate} from 'remotion';

export const Intro: React.FC = () => {
    const frame = useCurrentFrame();

    const titleOpacity = interpolate(frame, [0, 30], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
    });
    const subtitleOpacity = interpolate(frame, [20, 60], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
    });

    return (
        <div
            style={{
                flex: 1,
                background: 'radial-gradient(circle at top, #0ea5e9 0, #020617 60%)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontFamily: 'system-ui, sans-serif',
            }}
        >
            <h1
                style={{
                    fontSize: 72,
                    fontWeight: 800,
                    letterSpacing: 2,
                    margin: 0,
                    opacity: titleOpacity,
                }}
            >
                Du monolithe
            </h1>
            <h1
                style={{
                    fontSize: 72,
                    fontWeight: 800,
                    letterSpacing: 2,
                    margin: 0,
                    opacity: titleOpacity,
                }}
            >
                aux microservices
            </h1>
            <p
                style={{
                    marginTop: 32,
                    fontSize: 28,
                    opacity: subtitleOpacity,
                }}
            >
                Comprendre l’évolution de l’architecture des applications modernes
            </p>
        </div>
    );
};
