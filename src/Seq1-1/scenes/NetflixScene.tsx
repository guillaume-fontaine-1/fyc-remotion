// src/scenes/NetflixScene.tsx
import {useCurrentFrame, interpolate} from 'remotion';
import {NetflixLikeLogo} from '../assets/NetflixLikeLogo';
import {NetworkSvg} from '../assets/NetworkSvg';

export const NetflixScene: React.FC = () => {
    const frame = useCurrentFrame();

    const appear = interpolate(frame, [0, 20], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
    });

    const trafficProgress = interpolate(frame, [20, 180], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
    });

    const deployStep = interpolate(
        frame,
        [60, 120, 180],
        [0, 1, 2],
        {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
        }
    );

    return (
        <div
            style={{
                flex: 1,
                background:
                    'radial-gradient(circle at top, #7f1d1d 0, #020617 55%, #020617 100%)',
                color: '#f9fafb',
                fontFamily: 'system-ui, sans-serif',
                padding: '40px 80px',
                display: 'flex',
                flexDirection: 'column',
                gap: 32,
            }}
        >
            <div
                style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    opacity: appear,
                }}
            >
                <div style={{display: 'flex', flexDirection: 'column', gap: 16}}>
                    <NetflixLikeLogo width={260} height={90} />
                    <span style={{fontSize: 16, opacity: 0.7}}>
            Exemple inspiré des plateformes de streaming
          </span>
                </div>

                <div
                    style={{
                        width: 420,
                        height: 260,
                        borderRadius: 20,
                        backgroundColor: 'rgba(15,23,42,0.9)',
                        padding: 16,
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                    }}
                >
          <span style={{fontSize: 18, opacity: 0.9}}>
            Trafic & pics de charge
          </span>

                    {/* Graphique simplifié */}
                    <div
                        style={{
                            flex: 1,
                            marginTop: 8,
                            borderRadius: 12,
                            backgroundColor: '#020617',
                            position: 'relative',
                            overflow: 'hidden',
                            padding: 12,
                        }}
                    >
                        {/* axes */}
                        <div
                            style={{
                                position: 'absolute',
                                left: 12,
                                top: 12,
                                bottom: 12,
                                width: 1,
                                backgroundColor: '#1f2937',
                            }}
                        />
                        <div
                            style={{
                                position: 'absolute',
                                left: 12,
                                right: 12,
                                bottom: 12,
                                height: 1,
                                backgroundColor: '#1f2937',
                            }}
                        />

                        {/* "courbe" simplifiée */}
                        <div
                            style={{
                                position: 'absolute',
                                left: 12,
                                bottom: 12,
                                width: `${trafficProgress * 100}%`,
                                height: '100%',
                                clipPath: 'polygon(0% 60%, 30% 40%, 60% 75%, 80% 20%, 100% 10%, 100% 100%, 0 100%)',
                                background:
                                    'linear-gradient(180deg, rgba(248,113,113,1) 0%, rgba(127,29,29,0.4) 100%)',
                                transition: 'width 0.2s',
                            }}
                        />
                    </div>

                    <div
                        style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            marginTop: 12,
                            fontSize: 14,
                            opacity: 0.85,
                        }}
                    >
                        <span>Trafic normal</span>
                        <span>Pic de trafic (soir, sorties, live)</span>
                    </div>
                </div>
            </div>

            {/* Texte + réseau de microservices */}
            <div
                style={{
                    flex: 1,
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: 40,
                    opacity: appear,
                }}
            >
                <div style={{maxWidth: 600}}>
                    <h2 style={{fontSize: 40, marginBottom: 16}}>
                        Gérer des millions de requêtes
                    </h2>
                    <p style={{fontSize: 22, lineHeight: 1.5, marginBottom: 12}}>
                        Des plateformes comme Netflix ont adopté des centaines de
                        microservices pour absorber des pics de trafic massifs, tout en
                        gardant une expérience fluide pour les utilisateurs.
                    </p>
                    <p style={{fontSize: 22, lineHeight: 1.5, marginBottom: 12}}>
                        Chaque fonctionnalité — authentification, recommandations,
                        streaming, facturation — est gérée par un ou plusieurs
                        microservices dédiés, qui peuvent être scalés indépendamment.
                    </p>

                    {/* Évolution des déploiements */}
                    <div
                        style={{
                            marginTop: 24,
                            padding: 16,
                            borderRadius: 16,
                            backgroundColor: 'rgba(15,23,42,0.9)',
                            fontSize: 18,
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 8,
                        }}
                    >
            <span style={{opacity: 0.8}}>
              Évolution de la cadence de déploiement :
            </span>
                        <DeployStep
                            label="Quelques déploiements par semaine"
                            active={deployStep >= 0}
                        />
                        <DeployStep
                            label="Déploiements quotidiens"
                            active={deployStep >= 1}
                        />
                        <DeployStep
                            label="Déploiements continus, plusieurs fois par heure"
                            active={deployStep >= 2}
                        />
                    </div>
                </div>

                <div
                    style={{
                        flex: 1,
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                    }}
                >
                    <NetworkSvg width={420} height={260} />
                </div>
            </div>
        </div>
    );
};

const DeployStep: React.FC<{label: string; active: boolean}> = ({
                                                                    label,
                                                                    active,
                                                                }) => {
    return (
        <div
            style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                opacity: active ? 1 : 0.4,
                transform: active ? 'scale(1)' : 'scale(0.98)',
                transition: 'all 0.2s',
            }}
        >
            <div
                style={{
                    width: 10,
                    height: 10,
                    borderRadius: 999,
                    backgroundColor: active ? '#22c55e' : '#4b5563',
                }}
            />
            <span>{label}</span>
        </div>
    );
};
