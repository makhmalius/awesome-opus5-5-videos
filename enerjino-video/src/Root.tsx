import {Composition} from "remotion";
import {EnerjinoReel} from "./enerjino/Reel";
import {DURATION_S, FPS} from "./enerjino/timeline";
import {EnerjinoReelCollage} from "./vox/VoxReel";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* v2: paper-collage explainer style */}
      <Composition
        id="EnerjinoReelCollage"
        component={EnerjinoReelCollage}
        durationInFrames={DURATION_S * FPS}
        fps={FPS}
        width={1080}
        height={1920}
      />
      {/* v1: yellow line-art on charcoal */}
      <Composition
        id="EnerjinoReel"
        component={EnerjinoReel}
        durationInFrames={DURATION_S * FPS}
        fps={FPS}
        width={1080}
        height={1920}
      />
    </>
  );
};
