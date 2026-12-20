import React from 'react';
import {AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Bg} from '../components/Bg';
import {PulseMark, Wordmark} from '../components/Logo';
import {Chip, Kinetic, Sub} from '../components/Text';
import {C, FONT} from '../theme';
import {BRAND} from '../brand';

const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const Exit: React.FC<{children: React.ReactNode; frames?: number}> = ({children, frames = 7}) => {
  const f = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const o = interpolate(f, [durationInFrames - frames, durationInFrames], [0, 1], cl);
  return <AbsoluteFill style={{opacity: 1 - o, scale: `${1 + o * 0.1}`, filter: `blur(${o * 12}px)`}}>{children}</AbsoluteFill>;
};

export const Hook: React.FC<{lines: string[]; per: number; punch: string}> = ({lines, per, punch}) => {
  const f = useCurrentFrame();
  const punchAt = lines.length * per;
  return (
    <AbsoluteFill>
      <Bg />
      <Exit>
        {f < punchAt ? (
          <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 26}}>
            {lines.map((l, i) => {
              const st = i * per;
              const p = interpolate(f, [st, st + 8], [0, 1], {...cl, easing: Easing.bezier(0.2, 0.9, 0.3, 1.2)});
              const strike = interpolate(f, [st + per * 0.55, st + per * 0.85], [0, 1], cl);
              return (
                <div key={i} style={{position: 'relative', fontFamily: FONT, fontWeight: 800, fontSize: 96, color: '#fff', opacity: p * (strike > 0 ? 0.55 + 0.45 * (1 - strike) : 1), translate: `${(1 - p) * -120}px 0px`, letterSpacing: -2}}>
                  {l}
                  <div style={{position: 'absolute', left: -10, top: '52%', height: 12, borderRadius: 6, background: C.pulse, width: `calc(${strike * 100}% + 20px)`, opacity: strike > 0 ? 1 : 0}} />
                </div>
              );
            })}
          </AbsoluteFill>
        ) : (
          <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', scale: `${interpolate(f, [punchAt, punchAt + 10], [1.4, 1], {...cl, easing: Easing.bezier(0.16, 1, 0.3, 1)})}`}}>
            <Kinetic text={punch} size={124} delay={punchAt} stagger={3} align="center" />
          </AbsoluteFill>
        )}
      </Exit>
    </AbsoluteFill>
  );
};

export const Brand: React.FC = () => {
  const f = useCurrentFrame();
  const swap = 62;
  return (
    <AbsoluteFill>
      <Bg />
      <Exit>
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 34}}>
          <PulseMark size={180} delay={2} />
          {f < swap ? (
            <>
              <div style={{opacity: interpolate(f, [12, 22], [0, 1], cl), translate: `0px ${interpolate(f, [12, 22], [30, 0], cl)}px`}}><Wordmark size={92} /></div>
              <Sub text="presents" delay={24} size={40} align="center" />
            </>
          ) : (
            <>
              <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 150, color: '#fff', letterSpacing: -4, scale: `${interpolate(f, [swap, swap + 10], [1.3, 1], {...cl, easing: Easing.bezier(0.16, 1, 0.3, 1)})}`, opacity: interpolate(f, [swap, swap + 6], [0, 1], cl)}}>
                {BRAND.productA} <span style={{color: C.mint}}>{BRAND.productB}</span>
              </div>
              <Sub text={BRAND.productLine} delay={swap + 8} size={44} align="center" />
            </>
          )}
        </AbsoluteFill>
      </Exit>
    </AbsoluteFill>
  );
};

export const Statement: React.FC<{kicker?: string; text: string; sub?: string; size?: number; keys?: string[]}> = ({kicker, text, sub, size = 120, keys}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Bg />
      <Exit>
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 36, padding: 120, scale: `${interpolate(f, [0, 90], [1.06, 1], cl)}`}}>
          {kicker && <Chip text={kicker} delay={0} />}
          <Kinetic text={text} size={size} delay={4} stagger={3} align="center" />
          {sub && <Sub text={sub} delay={18} size={42} align="center" />}
          {keys && (
            <div style={{display: 'flex', gap: 18, marginTop: 10}}>
              {keys.map((k, i) => {
                const d = 22 + i * 6;
                const p = interpolate(f, [d, d + 8], [0, 1], {...cl, easing: Easing.bezier(0.34, 1.56, 0.64, 1)});
                const press = interpolate(f, [44, 48, 54], [0, 8, 0], cl);
                return (
                  <div key={k} style={{fontFamily: FONT, fontWeight: 800, fontSize: 56, color: '#0b3b38', background: '#fff', borderRadius: 18, padding: '18px 34px', boxShadow: `0 ${10 - press}px 0 #9fb8b5`, translate: `0px ${press}px`, scale: `${p}`}}>{k}</div>
                );
              })}
            </div>
          )}
        </AbsoluteFill>
      </Exit>
    </AbsoluteFill>
  );
};

export const Wall: React.FC<{shots: string[]; labels: string[]; title: string}> = ({shots, labels, title}) => {
  const f = useCurrentFrame();
  const z = interpolate(f, [0, 34], [3.2, 1], {...cl, easing: Easing.bezier(0.65, 0, 0.35, 1)});
  const cols = 4;
  const w = 400;
  const h = (w * 813) / 1440;
  return (
    <AbsoluteFill>
      <Bg />
      <Exit>
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
          <div style={{display: 'grid', gridTemplateColumns: `repeat(${cols}, ${w}px)`, gap: 28, scale: `${z}`, transformOrigin: '200px 112px', translate: `${((z - 1) / 2.2) * 642}px ${-60 + ((z - 1) / 2.2) * 187}px`}}>
            {shots.map((s, i) => {
              const d = 10 + i * 2;
              const p = interpolate(f, [d, d + 10], [0, 1], cl);
              return (
                <div key={s} style={{position: 'relative', width: w, height: h, borderRadius: 14, overflow: 'hidden', boxShadow: '0 20px 50px rgba(0,0,0,0.5)', border: '2px solid rgba(255,255,255,0.2)', opacity: i === 0 ? 1 : p}}>
                  <Img src={staticFile(`shots/${s}.png`)} style={{width: w, height: h}} />
                  <div style={{position: 'absolute', left: 10, bottom: 10, background: 'rgba(4,32,31,0.85)', color: '#fff', fontFamily: FONT, fontWeight: 800, fontSize: 22, padding: '6px 12px', borderRadius: 8}}>{labels[i]}</div>
                </div>
              );
            })}
          </div>
        </AbsoluteFill>
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 90}}>
          <Kinetic text={title} size={76} delay={30} align="center" stagger={3} />
        </div>
      </Exit>
    </AbsoluteFill>
  );
};

export const Abdm: React.FC<{m1Approved: boolean}> = ({m1Approved}) => {
  const f = useCurrentFrame();
  const m1Text = m1Approved ? 'Approved by NHA' : 'NHA certification in progress';
  const ms = [
    {k: 'M1', t: 'ABHA creation & verification', s: m1Text, done: m1Approved},
    {k: 'M2', t: 'Coming soon', s: 'Directly in the HMS', done: false},
    {k: 'M3', t: 'Coming soon', s: 'Directly in the HMS', done: false},
    {k: 'M4', t: 'Coming soon', s: 'Directly in the HMS', done: false},
  ];
  return (
    <AbsoluteFill>
      <Bg />
      <Exit>
        <AbsoluteFill style={{alignItems: 'center', paddingTop: 120, flexDirection: 'column', gap: 26}}>
          <Chip text="Ayushman Bharat Digital Mission" color={C.tealDeep} />
          <Kinetic text="*ABDM* & *ABHA* inside the HMS" size={96} delay={6} align="center" />
          <div style={{display: 'flex', gap: 28, marginTop: 50}}>
            {ms.map((m, i) => {
              const d = 22 + i * 10;
              const p = interpolate(f, [d, d + 14], [0, 1], {...cl, easing: Easing.bezier(0.34, 1.4, 0.64, 1)});
              const first = i === 0;
              return (
                <div key={m.k} style={{width: first ? 560 : 340, height: 330, borderRadius: 28, padding: 34, boxSizing: 'border-box', background: first ? `linear-gradient(160deg, ${C.teal}, ${C.tealDeep})` : 'rgba(255,255,255,0.07)', border: first ? 'none' : '2px dashed rgba(255,255,255,0.3)', scale: `${p}`, opacity: p, display: 'flex', flexDirection: 'column', gap: 16, fontFamily: FONT, color: '#fff', boxShadow: first ? '0 30px 80px rgba(20,184,166,0.4)' : 'none'}}>
                  <div style={{fontWeight: 900, fontSize: 84, letterSpacing: -2}}>{m.k}</div>
                  <div style={{fontWeight: 800, fontSize: first ? 40 : 38, lineHeight: 1.15}}>{m.t}</div>
                  <div style={{marginTop: 'auto', fontWeight: 800, fontSize: first ? 30 : 26, color: first ? '#04201f' : C.soft, background: first ? (m.done ? C.gold : '#ccfbf1') : 'transparent', borderRadius: 999, padding: first ? '10px 20px' : 0, alignSelf: 'flex-start'}}>{m.done ? '✓ ' : ''}{m.s}</div>
                </div>
              );
            })}
          </div>
          <Sub text="Scan a patient's ABHA card right at the registration desk" delay={70} size={38} align="center" />
        </AbsoluteFill>
      </Exit>
    </AbsoluteFill>
  );
};

export const WhyUs: React.FC<{items: string[]}> = ({items}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Bg />
      <Exit>
        <AbsoluteFill style={{padding: '110px 140px', flexDirection: 'column', gap: 40}}>
          <Kinetic text={BRAND.builtFor} size={92} delay={0} stagger={3} />
          <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 26, marginTop: 30}}>
            {items.map((it, i) => {
              const d = 20 + i * 7;
              const p = interpolate(f, [d, d + 12], [0, 1], {...cl, easing: Easing.bezier(0.16, 1, 0.3, 1)});
              return (
                <div key={it} style={{display: 'flex', alignItems: 'center', gap: 22, background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.14)', borderRadius: 22, padding: '26px 30px', opacity: p, translate: `${(1 - p) * 80}px 0px`, fontFamily: FONT, fontWeight: 700, fontSize: 40, color: '#fff'}}>
                  <div style={{width: 52, height: 52, borderRadius: 26, background: C.teal, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 30, flexShrink: 0}}>✓</div>
                  {it}
                </div>
              );
            })}
          </div>
        </AbsoluteFill>
      </Exit>
    </AbsoluteFill>
  );
};

export const Cta: React.FC = () => {
  const f = useCurrentFrame();
  const glow = 0.5 + 0.5 * Math.sin(f / 8);
  return (
    <AbsoluteFill>
      <Bg />
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 30}}>
        <PulseMark size={150} delay={0} />
        <div style={{opacity: interpolate(f, [8, 18], [0, 1], cl)}}><Wordmark size={96} /></div>
        <Kinetic text={BRAND.ctaQuestion} size={70} delay={16} align="center" weight={700} />
        <div style={{marginTop: 20, display: 'flex', alignItems: 'center', gap: 24, fontFamily: FONT, fontWeight: 900, fontSize: 104, color: '#04201f', background: '#fff', borderRadius: 999, padding: '22px 64px', letterSpacing: 1, boxShadow: `0 0 ${40 + glow * 50}px rgba(94,234,212,${0.4 + glow * 0.4})`, scale: `${interpolate(f, [30, 44], [0, 1], {...cl, easing: Easing.bezier(0.34, 1.56, 0.64, 1)})}`}}>
          <svg width={86} height={86} viewBox="0 0 24 24"><path fill={C.tealDeep} d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" /></svg>
          {BRAND.phone}
        </div>
        <Sub text={`${BRAND.ctaSub} · ${BRAND.company}`} delay={48} size={40} align="center" />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
