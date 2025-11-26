// src/scenes/Scalability.tsx
import {useCurrentFrame, interpolate} from 'remotion';
import {MonolithSvg} from '../assets/MonolithSvg';

export const Scalability: React.FC = () => {
    const frame = useCurrentFrame();

    const appear = interpolate(frame, [0, 20], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
    });

    const barGrowth = interpolate(frame, [30, 150], [0.1, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
    });

    const costPulse =
        1 + Math.sin((frame - 60) * 0.25) * 0.08; // légère pulsation du coût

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
            {/* Bloc visuel monolithe + scalabilité */}
            <div
                style={{
                    opacity: appear,
                    transform: `translateY(${(1 - appear) * 40}px)`,
                    transition: 'transform 0.3s',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 24,
                }}
            >
                <MonolithSvg width={420} height={300} />

                {/* Module gourmand mis en avant */}
                <div
                    style={{
                        marginTop: -60,
                        padding: '10px 16px',
                        borderRadius: 999,
                        backgroundColor: '#f97316',
                        fontSize: 18,
                        fontWeight: 600,
                        boxShadow: '0 0 20px rgba(248, 113, 113, 0.5)',
                    }}
                >
                    Module gourmand : Panier / Recherche
                </div>

                {/* Barres de ressources */}
                <div
                    style={{
                        marginTop: 20,
                        width: 420,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 8,
                        fontSize: 16,
                    }}
                >
                    <div style={{display: 'flex', justifyContent: 'space-between'}}>
                        <span>Ressources utilisées</span>
                        <span>{Math.round(barGrowth * 100)}%</span>
                    </div>
                    <div
                        style={{
                            height: 16,
                            borderRadius: 999,
                            backgroundColor: '#020617',
                            overflow: 'hidden',
                            border: '1px solid #1e293b',
                        }}
                    >
                        <div
                            style={{
                                width: `${barGrowth * 100}%`,
                                height: '100%',
                                background:
                                    'linear-gradient(90deg,#22c55e 0%,#eab308 50%,#ef4444 100%)',
                            }}
                        />
                    </div>

                    <div
                        style={{
                            marginTop: 10,
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                        }}
                    >
                        <span>Coût de scalabilité</span>
                        <div
                            style={{
                                padding: '6px 14px',
                                borderRadius: 999,
                                backgroundColor: '#b91c1c',
                                transform: `scale(${costPulse})`,
                                transformOrigin: 'right center',
                            }}
                        >
              <span
                  style={{
                      fontSize: 15,
                      fontWeight: 600,
                      color: '#fee2e2',
                  }}
              >
                On scale tout le monolithe
              </span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Texte explicatif */}
            <div
                style={{
                    maxWidth: 540,
                    opacity: appear,
                    transform: `translateY(${(1 - appear) * 40}px)`,
                }}
            >
                <h2 style={{fontSize: 40, marginBottom: 16}}>Scalabilité limitée</h2>
                <p style={{fontSize: 22, lineHeight: 1.5, marginBottom: 12}}>
                    Si un seul module consomme beaucoup de ressources — par exemple un
                    service de panier ou de recherche — on est obligé de scaler tout le
                    monolithe, même les parties qui n’en ont pas besoin.
                </p>
                <p style={{fontSize: 22, lineHeight: 1.5, marginBottom: 12}}>
                    Résultat&nbsp;: on dépense plus pour une efficacité moindre, et chaque
                    déploiement devient risqué.
                </p>
                <p style={{fontSize: 22, lineHeight: 1.5}}>
                    Les grandes plateformes, les e-commerces, les services vidéo ont vite
                    atteint les limites de cette approche et avaient besoin de beaucoup
                    plus de flexibilité.
                </p>
            </div>
        </div>
    );
};
