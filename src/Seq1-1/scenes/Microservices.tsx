// src/scenes/Microservices.tsx
import {useCurrentFrame, interpolate} from 'remotion';
import {MicroserviceSvg} from '../assets/MicroserviceSvg';
import {NetworkSvg} from '../assets/NetworkSvg';

export const Microservices: React.FC = () => {
    const frame = useCurrentFrame();

    const appear = interpolate(frame, [0, 20], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
    });

    // Séquences internes très simples
    const scalePanier = interpolate(frame, [60, 120], [1, 1.2], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
    });
    const scaleRecherche = interpolate(frame, [130, 190], [1, 1.2], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
    });
    const scalePaiement = interpolate(frame, [200, 260], [1, 1.2], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
    });

    const scaleCatalogue = interpolate(frame, [270, 330], [1, 1.2], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
    });
    const scaleNotifications = interpolate(frame, [340, 400], [1, 1.2], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
    });
    const scaleReco = interpolate(frame, [410, 470], [1, 1.2], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
    });

    const highlightScale = interpolate(frame, [540, 560], [1, 1.2], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
    });
    const highlightAgility = interpolate(frame, [670, 690], [1, 1.2], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
    });
    const highlightResilience = interpolate(frame, [810, 830], [1, 1.2], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
    });

    return (
        <div
            style={{
                flex: 1,
                backgroundColor: '#020617',
                color: '#e5e7eb',
                fontFamily: 'system-ui, sans-serif',
                padding: '40px 80px',
                display: 'flex',
                flexDirection: 'column',
                gap: 32,
            }}
        >

            {/* Titre centré en haut */}
            <h1 className="absolute top-16  text-6xl font-bold">
                Microservices
            </h1>
            <div
                style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    opacity: appear,
                    transform: `translateY(${(1 - appear) * 40}px)`,
                }}
            >


                <div
                    style={{
                        flex: 1,
                        display: 'flex',
                        justifyContent: 'center',
                    }}
                >
                    <NetworkSvg width={420} height={260} />
                </div>

            </div>

            {/* Grille de microservices */}
            <div
                style={{
                    flex: 1,
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                    gap: 24,
                    opacity: appear,
                }}
            >
                <div
                    style={{
                        display: 'flex',
                        justifyContent: 'center',
                        transform: `scale(${scalePanier})`,
                        transition: 'transform 0.2s',
                    }}
                >
                    <MicroserviceSvg label="Panier" />
                </div>
                <div
                    style={{
                        display: 'flex',
                        justifyContent: 'center',
                        transform: `scale(${scaleRecherche})`,
                        transition: 'transform 0.2s',
                    }}
                >
                    <MicroserviceSvg label="Recherche" />
                </div>
                <div
                    style={{
                        display: 'flex',
                        justifyContent: 'center',
                        transform: `scale(${scalePaiement})`,
                        transition: 'transform 0.2s',
                    }}
                >
                    <MicroserviceSvg label="Paiement" />
                </div>
                <div style={{display: 'flex', justifyContent: 'center',
                    transform: `scale(${scaleCatalogue})`,
                    transition: 'transform 0.2s',}}>
                    <MicroserviceSvg label="Catalogue" />
                </div>
                <div style={{display: 'flex', justifyContent: 'center',
                    transform: `scale(${scaleNotifications})`,
                    transition: 'transform 0.2s',}}>
                    <MicroserviceSvg label="Notifications" />
                </div>
                <div style={{display: 'flex', justifyContent: 'center',
                    transform: `scale(${scaleReco})`,
                    transition: 'transform 0.2s',}}>
                    <MicroserviceSvg label="Recommandations" />
                </div>
            </div>

            {/* Bénéfices */}
            <div
                style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: 24,
                    opacity: appear,
                }}
            >
                <BenefitCard
                    title="Scalabilité fine"
                    active={highlightScale > 1.05}
                    description="On scale uniquement le service qui en a besoin, au lieu de scaler toute l’application."
                />
                <BenefitCard
                    title="Agilité"
                    active={highlightAgility > 1.05}
                    description="On peut déployer un microservice sans stopper ni redéployer tout le reste du système."
                />
                <BenefitCard
                    title="Résilience"
                    active={highlightResilience > 1.05}
                    description="Si un microservice tombe, le reste continue de fonctionner, ce qui améliore la fiabilité globale."
                />
            </div>
        </div>
    );
};

type BenefitProps = {
    title: string;
    description: string;
    active?: boolean;
};

const BenefitCard: React.FC<BenefitProps> = ({title, description, active}) => {
    return (
        <div
            style={{
                flex: 1,
                padding: 20,
                borderRadius: 16,
                border: '1px solid #1f2937',
                background:
                    active ? 'linear-gradient(135deg,#0f172a,#0f766e)' : '#020617',
                boxShadow: active
                    ? '0 0 30px rgba(45, 212, 191, 0.35)'
                    : '0 0 10px rgba(15,23,42,0.4)',
                transition: 'all 0.2s',
            }}
        >
            <h3 style={{fontSize: 22, marginBottom: 8}}>{title}</h3>
            <p style={{fontSize: 18, lineHeight: 1.5}}>{description}</p>
        </div>
    );
};
