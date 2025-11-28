// src/scenes/Scalability.tsx
import {useCurrentFrame, interpolate,} from 'remotion';
import {MonolithSvg} from '../assets/MonolithSvg';

export const Scalability: React.FC = () => {
    const frame = useCurrentFrame();

    const appear = interpolate(frame, [0, 20], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
    });

    const barGrowth = interpolate(frame, [300, 480], [0.1, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
    });

    const costPulse =
             1 + Math.sin(frame * 0.25) * 0.08;

    return (

        <div className="relative h-screen w-screen bg-slate-950 text-slate-100 font-sans">

            {/* Titre centré en haut */}
            <h1 className="absolute top-16 left-1/2 -translate-x-1/2 text-6xl font-bold">
                Scalabilité
            </h1>





            {/* Contenu centré */}
            <div className="flex items-center justify-center h-full w-full">
                <div
                    style={{
                        opacity: appear,
                        transform: `translateY(${(1 - appear) * 40}px)`,
                        transition: 'transform 0.3s',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: 24,
                        scale: 1.7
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
                        Module gourmand : Panier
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
                                    opacity: frame > 300 ? 1 : 0,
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




                </div>

            </div>


        </div>
    );
};
