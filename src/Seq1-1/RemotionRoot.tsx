// src/RemotionRoot.tsx
import {Composition} from 'remotion';
import {MainVideo} from './MainVideo';

export const RemotionRoot: React.FC = () => {
    return (
        <>
            <Composition
                id="DuMonolitheAuxMicroservices"
                component={MainVideo}
                durationInFrames={2980} // ~5 minutes à 30 fps (à ajuster)
                fps={30}
                width={1920}
                height={1080}
            />
        </>
    );
};
