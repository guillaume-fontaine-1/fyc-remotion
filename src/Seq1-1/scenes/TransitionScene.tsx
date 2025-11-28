// src/scenes/TransitionScene.tsx
import {useCurrentFrame, interpolate} from 'remotion';
import {MonolithSvg} from '../assets/MonolithSvg';
import {NetworkSvg} from '../assets/NetworkSvg';

export const TransitionScene: React.FC = () => {
    const frame = useCurrentFrame();

    const splitProgress = interpolate(frame, [460, 480], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
    });

    const monolithOpacity = 1 - splitProgress;
    const networkOpacity = splitProgress;

    return (
        <div
            style={{
                flex: 1,
                backgroundColor: '#020617',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: 'system-ui, sans-serif',
                scale: 2,
            }}
        >
            <div
                style={{
                    position: 'relative',
                    width: 800,
                    height: 400,
                }}
            >
                <div
                    style={{
                        position: 'absolute',
                        inset: 0,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        opacity: monolithOpacity,
                    }}
                >
                    <MonolithSvg width={500} height={360} />
                </div>

                <div
                    style={{
                        position: 'absolute',
                        inset: 0,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        opacity: networkOpacity,
                    }}
                >
                    <NetworkSvg width={500} height={360} />
                </div>
            </div>
        </div>
    );
};
