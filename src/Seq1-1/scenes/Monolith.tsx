// src/scenes/Monolith.tsx
import {useCurrentFrame, interpolate} from 'remotion';
import {MonolithSvg} from '../assets/MonolithSvg';

export const Monolith: React.FC = () => {
    const frame = useCurrentFrame();

    const opacity = interpolate(frame, [0, 20], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
    });

    const shake =
        frame > 120
            ? Math.sin(frame * 0.5) * 4 // vibration quand on parle des limites
            : 0;

    return (
        <div
            style={{
                flex: 1,
                backgroundColor: '#020617',
                color: '#e5e7eb',
                fontFamily: 'system-ui, sans-serif',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-around',
                padding: '0 80px',
            }}
        >
            <div
                style={{
                    transform: `translateX(${shake}px)`,
                    opacity,
                }}
            >
                <MonolithSvg width={500} height={360} />
            </div>

            <div style={{maxWidth: 540, opacity}}>
                <h2 style={{fontSize: 40, marginBottom: 16}}>Le monolithe</h2>
                <p style={{fontSize: 22, lineHeight: 1.5, marginBottom: 12}}>
                    Pendant longtemps, les applications étaient conçues sous forme de monolithes.
                    Tout était regroupé dans un seul bloc&nbsp;: interface, logique métier,
                    accès aux données.
                </p>
                <p style={{fontSize: 22, lineHeight: 1.5}}>
                    C’est simple à démarrer… mais rapidement difficile à maintenir et à faire
                    évoluer.
                </p>
            </div>
        </div>
    );
};
