import React from 'react';
import {Audio} from '@remotion/media';
import {AbsoluteFill, interpolate, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Flash, VAbdm, VBeat, VBeatT, VBg, VBrand, VCta, VHook, VStatement, VWall, VWhy, Watermark} from './VScenes';
import {VCam} from './VScreen';

const full = (at = 0): VCam => ({at, x: 720, y: 406, cw: 1440});
const to = (at: number, x: number, y: number, cw: number): VCam => ({at, x, y, cw});

type It =
  | {k: 'hook'; dur: number}
  | {k: 'brand'; dur: number}
  | {k: 'st'; dur: number; text: string; kicker?: string; keys?: string[]; size?: number}
  | {k: 'b'; dur: number; b: VBeatT}
  | {k: 'wall'; dur: number}
  | {k: 'abdm'; dur: number}
  | {k: 'why'; dur: number}
  | {k: 'cta'; dur: number};

export const V_ITEMS: It[] = [
  {k: 'hook', dur: 180},
  {k: 'brand', dur: 120},
  {k: 'st', dur: 60, kicker: 'For owners & admins', text: 'Total *control*', size: 150},
  {k: 'b', dur: 180, b: {shot: 'O1', kicker: 'Owner dashboard', title: 'Your hospital, *live* on one screen', cams: [full(), to(24, 520, 190, 700), to(90, 520, 190, 700), to(105, 840, 725, 760), to(180, 860, 725, 760)], boxes: [{from: 108, x: 285, y: 642, w: 1112, h: 165}], cuts: [{from: 120, x: 1134, y: 642, w: 263, h: 165, dy: -260}]}},
  {k: 'b', dur: 90, b: {shot: 'O16', kicker: 'Ctrl + K', title: 'Any patient. Any action. *One key.*', cams: [full(), to(20, 720, 315, 720), to(90, 720, 315, 700)], boxes: [{from: 30, x: 412, y: 100, w: 616, h: 62}]}},
  {k: 'b', dur: 150, b: {shot: 'O2', kicker: 'Approvals', title: 'Refunds and discounts wait for *your OK*', cams: [full(), to(22, 1150, 320, 640), to(150, 1160, 320, 620)], boxes: [{from: 30, to: 80, x: 1274, y: 158, w: 114, h: 336, label: 'One tap'}], clicks: [{at: 105, x: 1330, y: 181, fromX: 1150, fromY: 420}]}},
  {k: 'b', dur: 120, b: {shot: 'O3', kicker: 'Reports', title: '*27 reports.* One tap.', cams: [full(), to(20, 560, 300, 700), to(60, 1100, 300, 700), to(105, 840, 640, 700), to(120, 840, 640, 690)]}},
  {k: 'b', dur: 120, b: {shot: 'O4', kicker: 'Daily collection', title: 'Every rupee, *every day*', cams: [full(), to(20, 700, 295, 760), to(75, 700, 295, 760), to(105, 900, 560, 760), to(120, 900, 560, 750)], boxes: [{from: 25, to: 78, x: 283, y: 257, w: 1018, h: 80}]}},
  {k: 'b', dur: 90, b: {shot: 'B11', kicker: 'Cash by counter', title: 'See who collected *what*', cams: [full(), to(20, 700, 365, 760), to(90, 720, 365, 740)], boxes: [{from: 28, x: 283, y: 343, w: 1112, h: 44}]}},
  {k: 'b', dur: 120, b: {shot: 'O13', kicker: 'Roles & access', title: 'You decide *who sees what*', cams: [full(), to(20, 620, 300, 720), to(75, 900, 500, 720), to(120, 900, 500, 700)]}},
  {k: 'b', dur: 90, b: {shot: 'O9', kicker: 'Activity log', title: 'Every action *logged*', cams: [full(), to(20, 600, 480, 720), to(90, 620, 520, 700)]}},
  {k: 'b', dur: 90, b: {shot: 'O6', kicker: 'Staff & roster', title: 'Duty roster for *every shift*', cams: [full(), to(20, 900, 330, 760), to(90, 920, 420, 740)]}},
  {k: 'b', dur: 90, b: {shot: 'O10', kicker: 'Settings', title: 'Set fees and tariffs *yourself*', cams: [full(), to(20, 1100, 290, 700), to(90, 1100, 290, 680)], boxes: [{from: 30, x: 1176, y: 145, w: 104, h: 282, label: 'Doctor fees'}]}},
  {k: 'st', dur: 120, text: 'Full control. / *At your fingertips.*', keys: ['Ctrl', 'K'], size: 120},
  {k: 'st', dur: 60, kicker: 'Every department', text: 'One *connected* system', size: 130},
  {k: 'b', dur: 60, b: {shot: 'R2', kicker: 'Reception', title: 'Register in *seconds*', cams: [full(), to(15, 520, 300, 720), to(60, 530, 300, 700)], boxes: [{from: 18, x: 300, y: 203, w: 182, h: 34, label: 'Scan ID / ABHA'}]}},
  {k: 'b', dur: 60, b: {shot: 'D2', kicker: 'Doctor desk', title: 'Doctor queue, *ready*', cams: [full(), to(15, 900, 200, 760), to(60, 920, 200, 740)], clicks: [{at: 40, x: 1335, y: 189, fromX: 1150, fromY: 380}]}},
  {k: 'b', dur: 60, b: {shot: 'D4', kicker: 'ICU', title: 'Vitals with *early alerts*', cams: [full(), to(15, 720, 600, 720), to(60, 730, 600, 700)], boxes: [{from: 20, x: 660, y: 552, w: 234, h: 28, label: 'NEWS2'}]}},
  {k: 'b', dur: 60, b: {shot: 'N2', kicker: 'Wards', title: 'A live *bed board*', cams: [full(), to(15, 840, 470, 800), to(60, 850, 480, 780)]}},
  {k: 'b', dur: 60, b: {shot: 'N10', kicker: 'Operation theatre', title: 'OT schedule, *sorted*', cams: [full(), to(15, 720, 420, 800), to(60, 740, 430, 780)]}},
  {k: 'b', dur: 60, b: {shot: 'L2', kicker: 'Lab', title: 'Sample to *report*', cams: [full(), to(15, 840, 170, 800), to(60, 850, 175, 780)]}},
  {k: 'b', dur: 60, b: {shot: 'L5', kicker: 'Radiology', title: 'Release in *one click*', cams: [full(), to(15, 900, 500, 760), to(60, 910, 520, 740)], clicks: [{at: 40, x: 1065, y: 648, fromX: 850, fromY: 760}]}},
  {k: 'b', dur: 60, b: {shot: 'P7', kicker: 'Pharmacy', title: 'Stock and *expiry* alerts', cams: [full(), to(15, 760, 560, 760), to(60, 770, 570, 740)], boxes: [{from: 20, x: 930, y: 488, w: 135, h: 322, label: 'Expiry'}]}},
  {k: 'b', dur: 60, b: {shot: 'B8', kicker: 'Billing', title: 'Final bill, *no surprises*', cams: [full(), to(15, 1180, 500, 640), to(60, 1185, 510, 620)], boxes: [{from: 20, x: 995, y: 485, w: 380, h: 38, label: 'Balance'}]}},
  {k: 'wall', dur: 60},
  {k: 'abdm', dur: 180},
  {k: 'why', dur: 120},
  {k: 'cta', dur: 120},
];

export const V_TOTAL = V_ITEMS.reduce((a, b) => a + b.dur, 0);
const DROPS = new Set(['brand', 'abdm', 'cta']);

const Sfx: React.FC<{name: string; at: number; vol?: number}> = ({name, at, vol = 0.5}) => (
  <Sequence from={Math.max(0, Math.round(at))} durationInFrames={60} layout="none">
    <Audio src={staticFile(`audio/${name}.wav`)} volume={vol} />
  </Sequence>
);

const GlobalBg: React.FC = () => {
  const f = useCurrentFrame();
  return <VBg gf={f} />;
};

export const VerticalVideo: React.FC<{m1Approved: boolean}> = ({m1Approved}) => {
  let t = 0;
  const seqs: React.ReactNode[] = [];
  const sfx: React.ReactNode[] = [];
  V_ITEMS.forEach((it, i) => {
    const from = t;
    let node: React.ReactNode = null;
    if (it.k === 'hook') node = <VHook lines={['Paper registers.', 'Bills on WhatsApp.', 'Stock in Excel.']} per={30} punch="Upgrade your *hospital.*" />;
    if (it.k === 'brand') node = <VBrand />;
    if (it.k === 'st') node = <VStatement text={it.text} kicker={it.kicker} keys={it.keys} size={it.size} />;
    if (it.k === 'b') node = <VBeat b={it.b} />;
    if (it.k === 'wall') node = <VWall shots={['O1', 'R2', 'D4', 'N2', 'L2', 'P7', 'B8', 'N10']} labels={['Owner', 'Reception', 'Doctor', 'Wards', 'Lab', 'Pharmacy', 'Billing', 'OT']} title="Every team. *One system.*" />;
    if (it.k === 'abdm') node = <VAbdm m1Approved={m1Approved} />;
    if (it.k === 'why') node = <VWhy items={['Secure Microsoft Azure cloud', 'English and Hindi screens', 'Logins for 7 teams', 'Built-in AI assistant']} />;
    if (it.k === 'cta') node = <VCta />;
    seqs.push(
      <Sequence key={i} from={from} durationInFrames={it.dur} name={`${i} ${it.k}${it.k === 'b' ? ' ' + it.b.shot : ''}`}>
        {node}
        {(DROPS.has(it.k) || (it.k === 'st' && i > 2)) && <Flash />}
      </Sequence>,
    );
    if (it.k === 'b') {
      sfx.push(<Sfx key={`w${i}`} name="whoosh" at={from} vol={0.35} />);
      (it.b.clicks ?? []).forEach((c, j) => sfx.push(<Sfx key={`c${i}${j}`} name="click" at={from + c.at} vol={0.8} />));
      (it.b.cuts ?? []).forEach((c, j) => sfx.push(<Sfx key={`p${i}${j}`} name="pop" at={from + c.from} vol={0.45} />));
    }
    if (it.k === 'hook') [0, 30, 60].forEach((d) => sfx.push(<Sfx key={`h${d}`} name="pop" at={from + d} vol={0.5} />));
    if (it.k === 'wall') sfx.push(<Sfx key="wall" name="whoosh" at={from} vol={0.55} />);
    t += it.dur;
  });
  return (
    <AbsoluteFill style={{background: '#04201f'}}>
      <GlobalBg />
      {seqs}
      <Watermark />
      <Audio src={staticFile('audio/music_vertical.wav')} volume={(f) => interpolate(f, [0, 6, V_TOTAL - 20, V_TOTAL], [0, 0.85, 0.85, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} />
      {sfx}
    </AbsoluteFill>
  );
};
