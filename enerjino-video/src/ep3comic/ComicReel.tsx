import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Audio } from "@remotion/media";
import { clamp, fontFamily } from "../enerjino/ui";
import { Captions, LogoSheet } from "../vox/kit";
import { Cue, SfxTrack } from "../vox/sfx";
import {
  EP3_CAPTIONS,
  EP3_DURATION_S,
  EP3_LOGO_AT,
  EP3_SCENES as S,
} from "../ep3/timeline";
import { K, Page, PrintTexture } from "./kit";
import {
  ArcherPage,
  CertPage,
  GasPage,
  GridPage,
  HookPage,
  HowPage,
  MottoPage,
  PathsPage,
  ResultsPage,
  WallsPage,
} from "./scenes";

/** A page slides in from the right over the previous one, like turning to the next comic page. */
const Leaf: React.FC<{
  t: number;
  start: number;
  end: number;
  children: React.ReactNode;
}> = ({ t, start, end, children }) => {
  if (t < start - 0.01 || t > end + 0.35) return null;
  const a =
    start === 0
      ? 1
      : interpolate(t, [start, start + 0.28], [0, 1], {
          ...clamp,
          easing: Easing.out(Easing.cubic),
        });
  return (
    <AbsoluteFill
      style={{
        translate: `${(1 - a) * 1100}px 0`,
        rotate: `${(1 - a) * 4}deg`,
        boxShadow: a < 1 ? "-30px 0 40px rgba(0,0,0,0.4)" : "none",
      }}
    >
      <Page>{children}</Page>
    </AbsoluteFill>
  );
};

const PUNCH = "comic-assets/sfx/punch.mp3";
const PUNCH2 = "comic-assets/sfx/punch2.mp3";
const BOING = "comic-assets/sfx/boing.mp3";
const BOING2 = "comic-assets/sfx/boing2.mp3";
const WHOOSH = "sfx/whoosh-paper.mp3";

const panels = [
  0, 3.6, 5.3, 7.7, 9.28, 16.7, 19.82, 23.0, 25.86, 26.4, 28.6, 29.9, 33.6,
  36.9, 49.3, 57.5, 59.4, 63.4, 66.3, 80.6,
];
const bursts = [
  0.6, 6.24, 7.88, 11.92, 14.66, 15.1, 18.26, 24.74, 27.64, 28.78, 30.1, 34.24,
  38.36, 41.0, 43.88, 47.02, 61.3, 65.1, 68.96, 69.85, 70.4, 80.72, 82.24,
  84.12,
];
const chars = [5.4, 7.8, 9.5, 21.0, 23.3, 34.6, 37.2, 50.0, 63.7, 77.6, 81.0];
const labels = [
  4.0, 21.74, 31.66, 37.4, 41.44, 58.34, 60.08, 64.8, 71.46, 74.1, 75.62, 77.58,
];

const COMIC_CUES: Cue[] = [
  { src: "sfx/factory.mp3", at: 0, vol: 0.2 },
  ...panels.map((at) => ({ src: PUNCH, at, vol: 0.32, len: 0.9 })),
  ...bursts.map((at, i) => ({
    src: i % 2 ? PUNCH2 : PUNCH,
    at,
    vol: 0.3,
    len: 0.9,
  })),
  ...chars.map((at, i) => ({ src: i % 2 ? BOING2 : BOING, at, vol: 0.28 })),
  ...labels.map((at) => ({ src: "sfx/pop.mp3", at, vol: 0.24 })),
  ...Object.values(S)
    .slice(1)
    .map((at) => ({ src: WHOOSH, at: at - 0.05, vol: 0.3 })),
  { src: WHOOSH, at: 40.9, vol: 0.32 },
  { src: WHOOSH, at: 69.44, vol: 0.32 },
  { src: "sfx/stamp.mp3", at: 55.6, vol: 0.5 },
  { src: WHOOSH, at: EP3_LOGO_AT - 0.05, vol: 0.3 },
  { src: "sfx/logo-reveal.mp3", at: EP3_LOGO_AT + 0.35, vol: 0.45 },
];

/** Episode 3 in a classic American comic-book style (same narration, captions slot and end card as the series). */
export const EnerjinoEp3Comic: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  return (
    <AbsoluteFill
      style={{ fontFamily, direction: "rtl", background: "#D9B57E" }}
    >
      <Leaf t={t} start={S.hook} end={S.workshop}>
        <HookPage t={t} />
      </Leaf>
      <Leaf t={t} start={S.workshop} end={S.grid}>
        <HowPage t={t} />
      </Leaf>
      <Leaf t={t} start={S.grid} end={S.gas}>
        <GridPage t={t} />
      </Leaf>
      <Leaf t={t} start={S.gas} end={S.results}>
        <GasPage t={t} />
      </Leaf>
      <Leaf t={t} start={S.results} end={S.walls}>
        <ResultsPage t={t} />
      </Leaf>
      <Leaf t={t} start={S.walls} end={S.cert}>
        <WallsPage t={t} />
      </Leaf>
      <Leaf t={t} start={S.cert} end={S.paths}>
        <CertPage t={t} />
      </Leaf>
      <Leaf t={t} start={S.paths} end={S.archer}>
        <PathsPage t={t} />
      </Leaf>
      <Leaf t={t} start={S.archer} end={S.motto}>
        <ArcherPage t={t} />
      </Leaf>
      <Leaf t={t} start={S.motto} end={EP3_DURATION_S + 1}>
        <MottoPage t={t} />
      </Leaf>
      <PrintTexture />
      <Captions
        t={t}
        captions={EP3_CAPTIONS}
        theme={{ bg: K.yellow, fg: K.ink, accent: K.red }}
      />
      <LogoSheet t={t} at={EP3_LOGO_AT} />
      <Audio src={staticFile("ep3/narration.mp3")} />
      <Audio src={staticFile("ep3/music.mp3")} volume={0.6} />
      <SfxTrack totalSeconds={EP3_DURATION_S} cues={COMIC_CUES} />
    </AbsoluteFill>
  );
};
