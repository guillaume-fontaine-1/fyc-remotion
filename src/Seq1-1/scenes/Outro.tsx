// src/scenes/Outro.tsx
import {useCurrentFrame, interpolate} from 'remotion';

export const Outro: React.FC = () => {
    const frame = useCurrentFrame();

    const titleOpacity = interpolate(frame, [0, 20], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
    });
    const pointsOpacity = interpolate(frame, [20, 60], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
    });
    const badgeOpacity = interpolate(frame, [40, 80], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
    });

    return (
        <div
            style={{
                flex: 1,
                background:
                    'radial-gradient(circle at top, #0ea5e9 0, #020617 55%, #020617 100%)',
                color: '#f9fafb',
                fontFamily: 'system-ui, sans-serif',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: 40,
                textAlign: 'center',
            }}
        >
            <h2
                style={{
                    fontSize: 52,
                    fontWeight: 800,
                    marginBottom: 24,
                    letterSpacing: 1.5,
                    opacity: titleOpacity,
                }}
            >
                Du système rigide...
                <br />
                ...à l’architecture flexible
            </h2>

            <div
                style={{
                    maxWidth: 900,
                    fontSize: 24,
                    lineHeight: 1.6,
                    opacity: pointsOpacity,
                }}
            >
                <p style={{marginBottom: 12}}>
                    Passer du monolithe aux microservices, c’est passer d’un bloc unique
                    mais difficile à faire évoluer, à un ensemble de services autonomes
                    qui peuvent grandir chacun à leur rythme.
                </p>
                <p style={{marginBottom: 12}}>
                    Cette évolution a été motivée par deux enjeux essentiels&nbsp;:
                </p>
                <ul
                    style={{
                        listStyle: 'none',
                        padding: 0,
                        margin: '12px 0 0 0',
                    }}
                >
                    <li style={{marginBottom: 8}}>
                        ✅ <strong>La scalabilité</strong> : absorber la croissance et les
                        pics de trafic sans tout casser.
                    </li>
                    <li>
                        ✅ <strong>L’agilité</strong> : déployer vite, souvent, avec un
                        impact limité en cas de problème.
                    </li>
                </ul>
            </div>

            <div
                style={{
                    marginTop: 40,
                    display: 'flex',
                    gap: 24,
                    opacity: badgeOpacity,
                }}
            >
                <Badge label="Flexibilité" />
                <Badge label="Scalabilité" />
                <Badge label="Agilité" />
            </div>

            <p
                style={{
                    marginTop: 40,
                    fontSize: 18,
                    opacity: badgeOpacity * 0.9,
                }}
            >
                Si tu veux aller plus loin, tu peux maintenant explorer des sujets comme
                le découpage par domaines, la communication entre microservices ou la
                mise en place d’une plateforme de déploiement continu.
            </p>
        </div>
    );
};

const Badge: React.FC<{label: string}> = ({label}) => (
    <div
        style={{
            padding: '10px 20px',
            borderRadius: 999,
            backgroundColor: 'rgba(15,23,42,0.9)',
            border: '1px solid rgba(148,163,184,0.6)',
            fontSize: 18,
            fontWeight: 600,
            letterSpacing: 1,
            textTransform: 'uppercase',
        }}
    >
        {label}
    </div>
);
