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
        <div className="flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_top,#0ea5e9_0,#020617_60%)] font-sans text-white">
            <h1
                className="m-0 text-5xl font-extrabold tracking-[0.15em] md:text-7xl"
                style={{opacity: titleOpacity}}
            >
                Du monolithe
            </h1>
            <h1
                className="m-0 text-5xl font-extrabold tracking-[0.15em] md:text-7xl"
                style={{opacity: titleOpacity}}
            >
                aux microservices
            </h1>
            <p
                className="mt-8 max-w-2xl text-center text-xl md:text-2xl"
                style={{opacity: subtitleOpacity}}
            >
                Comprendre l’évolution de l’architecture des applications modernes
            </p>
        </div>
    );
};
