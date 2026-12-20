import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {Bg} from '../components/Bg';
import {Box, Cam, Click, Cut, Screen} from '../components/Screen';
import {Chip, Kinetic, Sub} from '../components/Text';
import {C} from '../theme';

export type Beat = {
  shot: string;
  kicker?: string;
  kickerColor?: string;
  title: string;
  sub?: string;
  side?: 'left' | 'right' | 'full';
  cams?: Cam[];
  boxes?: Box[];
  cuts?: Cut[];
  clicks?: Click[];
  dur: number;
};

const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export const ScreenBeat: React.FC<{b: Beat}> = ({b}) => {
  const f = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const side = b.side ?? 'left';
  const inP = interpolate(f, [0, 16], [0, 1], {...cl, easing: Easing.bezier(0.16, 1, 0.3, 1)});
  const outP = interpolate(f, [durationInFrames - 7, durationInFrames], [0, 1], {...cl, easing: Easing.in(Easing.quad)});
  const dir = side === 'right' ? -1 : 1;
  const tilt = interpolate(f, [0, 16, durationInFrames], [dir * -24, dir * -6, dir * -2], cl);
  const width = side === 'full' ? 1300 : 1180;
  const quick = durationInFrames < 90;
  const text = (
    <div style={{display: 'flex', flexDirection: 'column', gap: 26}}>
      {b.kicker && <Chip text={b.kicker} delay={quick ? 0 : 4} color={b.kickerColor ?? C.teal} size={side === 'full' ? 26 : 26} />}
      <Kinetic text={b.title} size={side === 'full' ? 64 : 68} delay={quick ? 2 : 8} stagger={quick ? 1 : 2} align={side === 'full' ? 'center' : 'left'} />
      {b.sub && <Sub text={b.sub} delay={quick ? 10 : 20} size={side === 'full' ? 32 : 34} align={side === 'full' ? 'center' : 'left'} />}
    </div>
  );
  return (
    <AbsoluteFill>
      <Bg />
      <AbsoluteFill style={{scale: `${1 + outP * 0.08}`, opacity: 1 - outP, filter: `blur(${outP * 10}px)`}}>
        {side === 'full' ? (
          <>
            <div style={{position: 'absolute', left: (1920 - width) / 2, top: 56, perspective: 2400, translate: `0px ${(1 - inP) * 300}px`, opacity: inP}}>
              <Screen src={b.shot} width={width} cams={b.cams} boxes={b.boxes} cuts={b.cuts} clicks={b.clicks} tilt={0} />
            </div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 870}}>{text}</div>
          </>
        ) : (
          <>
            <div style={{position: 'absolute', top: 0, bottom: 0, width: 560, left: side === 'left' ? 90 : undefined, right: side === 'right' ? 90 : undefined, display: 'flex', alignItems: 'center'}}>{text}</div>
            <div style={{position: 'absolute', top: 185, left: side === 'left' ? 680 : 60, perspective: 2400, translate: `${(1 - inP) * 700 * dir}px 0px`, opacity: inP}}>
              <Screen src={b.shot} width={width} cams={b.cams} boxes={b.boxes} cuts={b.cuts} clicks={b.clicks} tilt={tilt} />
            </div>
          </>
        )}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
