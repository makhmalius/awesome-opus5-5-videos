import React from "react";
import {
  AbsoluteFill,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Audio } from "@remotion/media";
import { fontFamily } from "../enerjino/ui";
import { Captions, LogoSheet } from "../vox/kit";
import { Cue, POP, SfxTrack, WHOOSH } from "../vox/sfx";
import { Folio, H, alive } from "./herat";
import {
  EP3_CAPTIONS,
  EP3_DURATION_S,
  EP3_LOGO_AT,
  EP3_SCENES as S,
} from "./timeline";
import {
  ArcherScene,
  CertScene,
  GasScene,
  GridScene,
  HookScene,
  MottoScene,
  PathsScene,
  ResultsScene,
  WallsScene,
  WorkshopScene,
} from "./scenes";

/** Soft crossfade between "paintings" (no paper slide in this episode). */
const Leaf: React.FC<{
  t: number;
  start: number;
  end: number;
  children: React.ReactNode;
}> = ({ t, start, end, children }) => {
  if (t < start - 0.01 || t > end + 0.7) return null;
  const o = Math.min(
    start === 0 ? 1 : alive(t, start, 0.7),
    1 - alive(t, end, 0.7),
  );
  return <AbsoluteFill style={{ opacity: o }}>{children}</AbsoluteFill>;
};

const order = Object.values(S);

const EP3_CUES: Cue[] = [
  { src: "sfx/factory.mp3", at: 0, vol: 0.22 },
  ...order.slice(1).map((at) => ({ src: WHOOSH, at: at - 0.1, vol: 0.2 })),
  ...[
    4.1, 7.88, 11.92, 14.66, 15.1, 18.26, 21.0, 24.74, 25.86, 26.4, 28.78, 30.1,
    34.24, 37.4, 41.44, 43.88, 47.02, 58.34, 60.08, 64.8, 68.96, 71.46, 74.1,
    75.62, 77.58, 80.72, 82.24, 84.12,
  ].map((at) => ({
    src: POP,
    at,
    vol: 0.22,
  })),
  { src: "sfx/stamp.mp3", at: 55.6, vol: 0.5 },
  { src: WHOOSH, at: EP3_LOGO_AT - 0.05, vol: 0.3 },
  { src: "sfx/logo-reveal.mp3", at: EP3_LOGO_AT + 0.35, vol: 0.45 },
];

/** Episode 3: energy efficiency — Herat-school miniature look, same explainer structure and series end card. */
export const EnerjinoEp3: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  return (
    <AbsoluteFill style={{ fontFamily, direction: "rtl" }}>
      <Folio>
        <Leaf t={t} start={S.hook} end={S.workshop}>
          <HookScene t={t} />
        </Leaf>
        <Leaf t={t} start={S.workshop} end={S.grid}>
          <WorkshopScene t={t} />
        </Leaf>
        <Leaf t={t} start={S.grid} end={S.gas}>
          <GridScene t={t} />
        </Leaf>
        <Leaf t={t} start={S.gas} end={S.results}>
          <GasScene t={t} />
        </Leaf>
        <Leaf t={t} start={S.results} end={S.walls}>
          <ResultsScene t={t} />
        </Leaf>
        <Leaf t={t} start={S.walls} end={S.cert}>
          <WallsScene t={t} />
        </Leaf>
        <Leaf t={t} start={S.cert} end={S.paths}>
          <CertScene t={t} />
        </Leaf>
        <Leaf t={t} start={S.paths} end={S.archer}>
          <PathsScene t={t} />
        </Leaf>
        <Leaf t={t} start={S.archer} end={S.motto}>
          <ArcherScene t={t} />
        </Leaf>
        <Leaf t={t} start={S.motto} end={EP3_DURATION_S + 1}>
          <MottoScene t={t} />
        </Leaf>
      </Folio>
      <Captions
        t={t}
        captions={EP3_CAPTIONS}
        theme={{ bg: H.lapis, fg: H.ivory, accent: H.gold }}
      />
      <LogoSheet t={t} at={EP3_LOGO_AT} />
      <Audio src={staticFile("ep3/narration.mp3")} />
      <Audio src={staticFile("ep3/music.mp3")} volume={0.75} />
      <SfxTrack totalSeconds={EP3_DURATION_S} cues={EP3_CUES} />
    </AbsoluteFill>
  );
};
