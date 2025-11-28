// src/scenes/Monolith.tsx
import {useCurrentFrame, interpolate, Img, staticFile} from 'remotion';
import {MonolithSvg} from '../assets/MonolithSvg';

export const Monolith: React.FC = () => {
    const frame = useCurrentFrame();

    const opacity = interpolate(frame, [0, 20], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
    });

    const scale = interpolate(
        frame,
        [500, 510],
        [1.5, 2], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
    });

    const shiny = interpolate(
        frame,
        [160, 161, 190, 191, 220, 221, 250, 251, 290, 291],
        [0, 1, 1, 2, 2, 3, 3, 4, 4, 0], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
        });

    const translate = interpolate(
        frame,
        [800, 850, 851, 900],
        [0, 1000, -1000, 0], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
        });

    const atlas = interpolate(
        frame,
        [580, 581],
        [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp'
        }
    )

    const carte = interpolate(
        frame,
        [680, 681],
        [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp'
        }
    )


    return (
        <div className="relative h-screen w-screen bg-slate-950 text-slate-100 font-sans">

            {/* Titre centré en haut */}
            <h1 className="absolute top-16 left-1/2 -translate-x-1/2 text-6xl font-bold">
                Monolithe
            </h1>


            <div className="absolute top-1/2 left-16 -translate-y-1/2">
                <Img
                    style={{opacity: atlas}}
                    src={staticFile("atlas.JPG")}/>
            </div>
            {/* Contenu centré */}
            <div className="flex items-center justify-center h-full w-full">
                <div
                    style={{
                        transform: `translateY(${translate}px) scale(${scale})`,
                        opacity,
                    }}
                >
                    <MonolithSvg width={500} height={360} shiny={shiny} />
                </div>

            </div>
            <div className="absolute top-1/2 -right-13 -translate-y-1/2">
                <Img
                    style={{opacity: carte}}
                    src={staticFile("chateau-carte.jpg")}/>
            </div>


        </div>
    );
};
