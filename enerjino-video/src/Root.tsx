import { Composition } from "remotion";
import { EnerjinoReel } from "./enerjino/Reel";
import { DURATION_S, FPS } from "./enerjino/timeline";
import { EnerjinoReelCollage } from "./vox/VoxReel";
import { EnerjinoEp2 } from "./ep2/Ep2Reel";
import { EP2_DURATION_S } from "./ep2/timeline";
import { EnerjinoEp3 } from "./ep3/Ep3Reel";
import { ComicStyleFrames } from "./comic/StyleFrames";
import { EnerjinoEp3Comic } from "./ep3comic/ComicReel";
import { EP3_DURATION_S } from "./ep3/timeline";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* Episode 3, classic American comic-book version (needs the git-ignored public/comic-assets/) */}
      <Composition
        id="EnerjinoEp3Comic"
        component={EnerjinoEp3Comic}
        durationInFrames={EP3_DURATION_S * FPS}
        fps={FPS}
        width={1080}
        height={1920}
      />
      {/* Style test only (still frames): classic American comics */}
      <Composition
        id="ComicStyleFrames"
        component={ComicStyleFrames}
        durationInFrames={1}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{ frameIndex: 0 }}
      />
      {/* Episode 3: energy efficiency, Herat-school miniature look */}
      <Composition
        id="EnerjinoEp3"
        component={EnerjinoEp3}
        durationInFrames={EP3_DURATION_S * FPS}
        fps={FPS}
        width={1080}
        height={1920}
      />
      {/* Episode 2: energy-saving certificates */}
      <Composition
        id="EnerjinoEp2"
        component={EnerjinoEp2}
        durationInFrames={EP2_DURATION_S * FPS}
        fps={FPS}
        width={1080}
        height={1920}
      />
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
