// src/MainVideo.tsx
import {Html5Audio, Sequence, staticFile} from 'remotion';
import {Intro} from './scenes/Intro';
import {Monolith} from './scenes/Monolith';
import {Scalability} from './scenes/Scalability';
import {TransitionScene} from './scenes/TransitionScene';
import {Microservices} from './scenes/Microservices';
import {NetflixScene} from './scenes/NetflixScene';
import {Outro} from './scenes/Outro';
//import {SubtitleOverlay} from './components/SubtitleOverlay';
//import {subtitles} from './subtitles';

export const MainVideo: React.FC = () => {
    // timings approximatifs (à ajuster après enregistrement)
    const introDuration = 250;
    const monolithDuration = 950;
    const scalabilityDuration = 500;
    const transitionDuration = 520;
    const microservicesDuration = 980;
    const netflixDuration = 400;
    const outroDuration = 600;

    return (
        <div
            style={{
                flex: 1,
                backgroundColor: '#020617',
            }}
        >
            <Sequence from={0} durationInFrames={introDuration}>
                <Intro />
            </Sequence>

            <Sequence from={introDuration} durationInFrames={monolithDuration}>
                <Monolith />
            </Sequence>

            <Sequence
                from={introDuration + monolithDuration}
                durationInFrames={scalabilityDuration}
            >
                <Scalability />
            </Sequence>

            <Sequence
                from={introDuration + monolithDuration + scalabilityDuration}
                durationInFrames={transitionDuration}
            >
                <TransitionScene />
            </Sequence>

            <Sequence
                from={
                    introDuration + monolithDuration + scalabilityDuration + transitionDuration
                }
                durationInFrames={microservicesDuration}
            >
                <Microservices />
            </Sequence>

            <Sequence
                from={
                    introDuration +
                    monolithDuration +
                    scalabilityDuration +
                    transitionDuration +
                    microservicesDuration
                }
                durationInFrames={netflixDuration}
            >
                <NetflixScene />
            </Sequence>

            <Sequence
                from={
                    introDuration +
                    monolithDuration +
                    scalabilityDuration +
                    transitionDuration +
                    microservicesDuration +
                    netflixDuration
                }
                durationInFrames={outroDuration}
            >
                <Outro />
            </Sequence>

            <Html5Audio src={staticFile("Seq1-1.mp3")} />

            {/*
            Overlay global des sous-titres
            <SubtitleOverlay cues={subtitles} />
            */}
        </div>
    );
};
