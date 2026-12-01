// Sound-effects track for the collage reel. Times are seconds on the narration track and
// match the on-screen events in scenes.tsx (paper slaps, tape pops, marker sweeps, page turns).
import React from "react";
import { Sequence, interpolate, staticFile, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import { LOGO_AT } from "../enerjino/timeline";

export type Cue = { src: string; at: number; vol: number; len?: number };

export const SLAP = "sfx/paper-slap.mp3";
export const POP = "sfx/pop.mp3";
export const MARK = "sfx/marker.mp3";
export const WHOOSH = "sfx/whoosh-paper.mp3";

const cues: Cue[] = [
  // Ambience under the opening collage
  { src: "sfx/factory.mp3", at: 0, vol: 0.3 },
  // Photos, cards and notes landing on the page
  ...[
    0.35, 0.85, 1.35, 3.75, 11.2, 15.6, 15.75, 20.1, 22.2, 26.15, 31.5, 39.75,
    43.14, 43.4, 44.44, 49.55,
  ].map((at) => ({ src: SLAP, at, vol: 0.42, len: 0.9 })),
  // Tape labels and check marks
  ...[15.95, 26.6, 32.28, 34.3, 36.5, 45.2, 52.58, 53.36, 54.58].map((at) => ({
    src: POP,
    at,
    vol: 0.3,
  })),
  // Marker highlights
  ...[5.46, 8.3, 18.1, 20.3, 22.4, 28.34, 41.6, 46.1, 49.8].map((at) => ({
    src: MARK,
    at,
    vol: 0.26,
    len: 0.75,
  })),
  // Page slides between scenes
  ...[3.62, 7.92, 17.62, 26.02, 31.37, 42.92, 49.42].map((at) => ({
    src: WHOOSH,
    at,
    vol: 0.34,
  })),
  // Stamp, logo
  { src: "sfx/stamp.mp3", at: 24.66, vol: 0.55 },
  { src: WHOOSH, at: LOGO_AT - 0.05, vol: 0.34 },
  { src: "sfx/logo-reveal.mp3", at: LOGO_AT + 0.35, vol: 0.45 },
];

export const SfxTrack: React.FC<{ totalSeconds: number; cues?: Cue[] }> = ({
  totalSeconds,
  cues: list = cues,
}) => {
  const { fps } = useVideoConfig();
  return (
    <>
      {list.map((c, i) => {
        const from = Math.round(c.at * fps);
        const maxLen = Math.round((totalSeconds - c.at) * fps);
        const len = c.len ? Math.min(Math.round(c.len * fps), maxLen) : maxLen;
        const fadeFrames = Math.min(6, len);
        return (
          <Sequence key={i} from={from} durationInFrames={len} layout="none">
            <Audio
              src={staticFile(c.src)}
              // Short fade at the end of the cue so cut-off sounds don't click
              volume={(f) =>
                c.vol *
                interpolate(f, [len - fadeFrames, len], [1, 0], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                })
              }
            />
          </Sequence>
        );
      })}
    </>
  );
};
