import {Composition} from "remotion";
import {EnerjinoReel} from "./enerjino/Reel";
import {DURATION_S, FPS} from "./enerjino/timeline";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="EnerjinoReel"
      component={EnerjinoReel}
      durationInFrames={DURATION_S * FPS}
      fps={FPS}
      width={1080}
      height={1920}
    />
  );
};
