import React from 'react';
import {Audio} from '@remotion/media';
import {AbsoluteFill, interpolate, Sequence, staticFile} from 'remotion';
import {Beat, ScreenBeat} from './scenes/ScreenBeat';
import {Abdm, Brand, Cta, Hook, Statement, Wall, WhyUs} from './scenes/Misc';
import {WALL_LABELS, WALL_SHOTS} from './beats';

export type Item =
  | {k: 'hook'; dur: number; lines: string[]; per: number; punch: string}
  | {k: 'brand'; dur: number}
  | {k: 'statement'; dur: number; text: string; kicker?: string; sub?: string; size?: number; keys?: string[]; sfx?: string}
  | {k: 'beat'; dur: number; b: Beat}
  | {k: 'wall'; dur: number; title: string}
  | {k: 'abdm'; dur: number}
  | {k: 'why'; dur: number; items: string[]}
  | {k: 'cta'; dur: number};

export const total = (items: Item[]) => items.reduce((a, b) => a + b.dur, 0);

const Sfx: React.FC<{name: string; at: number; vol?: number}> = ({name, at, vol = 0.5}) => (
  <Sequence from={Math.max(0, Math.round(at))} durationInFrames={60} name={`sfx ${name}`} layout="none">
    <Audio src={staticFile(`audio/${name}.wav`)} volume={vol} />
  </Sequence>
);

export const Timeline: React.FC<{items: Item[]; music: string; m1Approved: boolean}> = ({items, music, m1Approved}) => {
  let t = 0;
  const seqs: React.ReactNode[] = [];
  const sfx: React.ReactNode[] = [];
  const dur = total(items);
  items.forEach((it, i) => {
    const from = t;
    let node: React.ReactNode = null;
    switch (it.k) {
      case 'hook':
        node = <Hook lines={it.lines} per={it.per} punch={it.punch} />;
        it.lines.forEach((_, j) => sfx.push(<Sfx key={`h${j}`} name="pop" at={from + j * it.per} vol={0.6} />));
        sfx.push(<Sfx key="hp" name="impact" at={from + it.lines.length * it.per} vol={0.7} />);
        break;
      case 'brand':
        node = <Brand />;
        sfx.push(<Sfx key={`r${i}`} name="riser" at={from - 40} vol={0.45} />);
        sfx.push(<Sfx key={`b${i}`} name="impact" at={from + 2} vol={0.8} />);
        sfx.push(<Sfx key={`b2${i}`} name="whoosh" at={from + 60} vol={0.6} />);
        break;
      case 'statement':
        node = <Statement text={it.text} kicker={it.kicker} sub={it.sub} size={it.size} keys={it.keys} />;
        sfx.push(<Sfx key={`s${i}`} name={it.sfx ?? 'impact'} at={from} vol={0.6} />);
        if (it.keys) sfx.push(<Sfx key={`sk${i}`} name="click" at={from + 44} vol={0.9} />);
        break;
      case 'beat':
        node = <ScreenBeat b={it.b} />;
        sfx.push(<Sfx key={`w${i}`} name="whoosh" at={from} vol={0.45} />);
        (it.b.clicks ?? []).forEach((c, j) => {
          sfx.push(<Sfx key={`c${i}-${j}`} name="click" at={from + c.at} vol={0.9} />);
          sfx.push(<Sfx key={`d${i}-${j}`} name="ding" at={from + c.at + 4} vol={0.35} />);
        });
        (it.b.cuts ?? []).forEach((c, j) => sfx.push(<Sfx key={`p${i}-${j}`} name="pop" at={from + c.from} vol={0.5} />));
        break;
      case 'wall':
        node = <Wall shots={WALL_SHOTS} labels={WALL_LABELS} title={it.title} />;
        sfx.push(<Sfx key={`wl${i}`} name="whoosh" at={from} vol={0.7} />);
        break;
      case 'abdm':
        node = <Abdm m1Approved={m1Approved} />;
        sfx.push(<Sfx key={`a${i}`} name="impact" at={from} vol={0.6} />);
        break;
      case 'why':
        node = <WhyUs items={it.items} />;
        sfx.push(<Sfx key={`y${i}`} name="whoosh" at={from} vol={0.5} />);
        break;
      case 'cta':
        node = <Cta />;
        sfx.push(<Sfx key={`ct${i}`} name="impact" at={from} vol={0.7} />);
        sfx.push(<Sfx key={`ct2${i}`} name="ding" at={from + 32} vol={0.5} />);
        break;
    }
    seqs.push(
      <Sequence key={i} from={from} durationInFrames={it.dur} name={`${i} ${it.k}${it.k === 'beat' ? ' ' + it.b.shot : ''}`}>
        {node}
      </Sequence>,
    );
    t += it.dur;
  });
  return (
    <AbsoluteFill style={{background: '#04201f'}}>
      {seqs}
      <Audio src={staticFile(music)} volume={(f) => interpolate(f, [0, 15, dur - 45, dur], [0, 0.55, 0.55, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} />
      {sfx}
    </AbsoluteFill>
  );
};
