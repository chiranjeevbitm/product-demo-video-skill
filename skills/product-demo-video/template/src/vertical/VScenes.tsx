import React from 'react';
import {AbsoluteFill, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {PulseMark, Wordmark} from '../components/Logo';
import {Chip, Kinetic, Sub} from '../components/Text';
import {C, FONT} from '../theme';
import {VBox, VCam, VClick, VCut, VScreen} from './VScreen';
import {BRAND} from '../brand';

const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const BEAT = 15;
// decays from 1 to 0 over each beat
const beatHit = (f: number) => Math.exp(-((((f % BEAT) + BEAT) % BEAT) / 4));

export const VBg: React.FC<{gf: number}> = ({gf}) => {
  const a = gf / 60;
  const hit = beatHit(gf);
  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 35%, ${C.bg2} 0%, ${C.bg1} 72%)`}}>
      <div style={{position: 'absolute', width: 1300, height: 1300, borderRadius: '50%', left: 200 + Math.sin(a) * 140, top: -300 + Math.cos(a * 0.8) * 160, background: 'radial-gradient(circle, rgba(20,184,166,0.38), transparent 65%)', filter: 'blur(30px)', opacity: 0.75 + 0.25 * hit}} />
      <div style={{position: 'absolute', width: 1000, height: 1000, borderRadius: '50%', left: -400 + Math.cos(a * 0.7) * 120, top: 1100 + Math.sin(a * 0.9) * 120, background: 'radial-gradient(circle, rgba(251,113,133,0.2), transparent 65%)', filter: 'blur(30px)'}} />
      <div style={{position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)', backgroundSize: '72px 72px', translate: `0px ${(gf * 2) % 72}px`, opacity: 0.6 + 0.4 * hit}} />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.6) 100%)'}} />
    </AbsoluteFill>
  );
};

// whip exit on the last frames of every scene
const Whip: React.FC<{children: React.ReactNode; frames?: number}> = ({children, frames = 5}) => {
  const f = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const o = interpolate(f, [durationInFrames - frames, durationInFrames], [0, 1], {...cl, easing: Easing.in(Easing.quad)});
  const i = interpolate(f, [0, 6], [1, 0], {...cl, easing: Easing.out(Easing.quad)});
  return <AbsoluteFill style={{opacity: 1 - o, translate: `0px ${-o * 260 + i * 200}px`, filter: `blur(${o * 14 + i * 10}px)`, scale: `${1 + o * 0.06}`}}>{children}</AbsoluteFill>;
};

export type VBeatT = {shot: string; kicker: string; title: string; sub?: string; cams: VCam[]; boxes?: VBox[]; cuts?: VCut[]; clicks?: VClick[]};

export const VBeat: React.FC<{b: VBeatT}> = ({b}) => {
  const f = useCurrentFrame();
  const inP = interpolate(f, [0, 12], [0, 1], {...cl, easing: Easing.bezier(0.16, 1, 0.3, 1)});
  const W = 960;
  const maxH = 800;
  const cardTop = 1150;
  // the card's own height changes with zoom; anchor its centre
  const punch = 1 + 0.018 * beatHit(f) * (f > 12 ? 1 : 0);
  return (
    <Whip>
      <div style={{position: 'absolute', left: 70, width: 860, top: 250, display: 'flex', flexDirection: 'column', gap: 22}}>
        <div style={{scale: `${1 + 0.06 * beatHit(f)}`, transformOrigin: 'left center', alignSelf: 'flex-start'}}>
          <Chip text={b.kicker} delay={0} size={30} />
        </div>
        <Kinetic text={b.title} size={86} delay={2} stagger={2} />
        {b.sub && <Sub text={b.sub} delay={10} size={40} />}
      </div>
      <CardAnchor top={cardTop} inP={inP} punch={punch}>
        <VScreen src={b.shot} W={W} maxH={maxH} cams={b.cams} boxes={b.boxes} cuts={b.cuts} clicks={b.clicks} />
      </CardAnchor>
    </Whip>
  );
};

const CardAnchor: React.FC<{children: React.ReactNode; top: number; inP: number; punch: number}> = ({children, top, inP, punch}) => (
  <div style={{position: 'absolute', left: 60, top, width: 960, height: 0, display: 'flex', alignItems: 'center', translate: `0px ${(1 - inP) * 500}px`, opacity: inP, scale: `${punch}`}}>
    {children}
  </div>
);

export const VHook: React.FC<{lines: string[]; per: number; punch: string}> = ({lines, per, punch}) => {
  const f = useCurrentFrame();
  const punchAt = lines.length * per;
  return (
    <Whip>
      {f < punchAt ? (
        <AbsoluteFill style={{alignItems: 'flex-start', justifyContent: 'center', flexDirection: 'column', gap: 40, paddingLeft: 80}}>
          {lines.map((l, i) => {
            const st = i * per;
            const p = interpolate(f, [st, st + 6], [0, 1], {...cl, easing: Easing.bezier(0.2, 0.9, 0.3, 1.25)});
            const strike = interpolate(f, [st + per * 0.5, st + per * 0.8], [0, 1], cl);
            return (
              <div key={i} style={{position: 'relative', fontFamily: FONT, fontWeight: 900, fontSize: 104, lineHeight: 1, color: '#fff', opacity: p * (1 - 0.45 * strike), translate: `${(1 - p) * -200}px 0px`, letterSpacing: -3}}>
                {l}
                <div style={{position: 'absolute', left: -12, top: '50%', height: 16, borderRadius: 8, background: C.pulse, width: `calc(${strike * 100}% + 24px)`, opacity: strike > 0 ? 1 : 0, rotate: '-2deg'}} />
              </div>
            );
          })}
        </AbsoluteFill>
      ) : (
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', padding: 80, scale: `${interpolate(f, [punchAt, punchAt + 8], [1.6, 1], {...cl, easing: Easing.bezier(0.16, 1, 0.3, 1)})}`}}>
          <Kinetic text={punch} size={140} delay={punchAt} stagger={3} align="center" lineHeight={1.02} />
        </AbsoluteFill>
      )}
    </Whip>
  );
};

export const VBrand: React.FC = () => {
  const f = useCurrentFrame();
  const swap = 60;
  return (
    <Whip>
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 40, paddingBottom: 140}}>
        <PulseMark size={230} delay={0} />
        {f < swap ? (
          <>
            <div style={{opacity: interpolate(f, [8, 16], [0, 1], cl), translate: `0px ${interpolate(f, [8, 16], [40, 0], cl)}px`}}><Wordmark size={100} /></div>
            <Sub text="presents" delay={18} size={48} align="center" />
          </>
        ) : (
          <>
            <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 190, lineHeight: 1, color: '#fff', letterSpacing: -6, scale: `${interpolate(f, [swap, swap + 8], [1.5, 1], {...cl, easing: Easing.bezier(0.16, 1, 0.3, 1)})}`}}>
              {BRAND.productA} <span style={{color: C.mint}}>{BRAND.productB}</span>
            </div>
            <Kinetic text="Hospital management for *every team*" size={64} delay={swap + 6} align="center" weight={700} />
          </>
        )}
      </AbsoluteFill>
    </Whip>
  );
};

export const VStatement: React.FC<{kicker?: string; text: string; size?: number; keys?: string[]}> = ({kicker, text, size = 130, keys}) => {
  const f = useCurrentFrame();
  return (
    <Whip>
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 46, padding: '0 80px 160px', scale: `${interpolate(f, [0, 120], [1.08, 1], cl)}`}}>
        {kicker && <Chip text={kicker} size={34} />}
        <Kinetic text={text} size={size} delay={3} stagger={3} align="center" lineHeight={1.02} />
        {keys && (
          <div style={{display: 'flex', gap: 22, marginTop: 20}}>
            {keys.map((k, i) => {
              const d = 18 + i * 5;
              const p = interpolate(f, [d, d + 7], [0, 1], {...cl, easing: Easing.bezier(0.34, 1.56, 0.64, 1)});
              const press = interpolate(f, [45, 48, 54], [0, 10, 0], cl);
              return <div key={k} style={{fontFamily: FONT, fontWeight: 900, fontSize: 80, color: '#0b3b38', background: '#fff', borderRadius: 24, padding: '22px 44px', boxShadow: `0 ${12 - press}px 0 #9fb8b5`, translate: `0px ${press}px`, scale: `${p}`}}>{k}</div>;
            })}
          </div>
        )}
      </AbsoluteFill>
    </Whip>
  );
};

export const VWall: React.FC<{shots: string[]; labels: string[]; title: string}> = ({shots, labels, title}) => {
  const f = useCurrentFrame();
  const z = interpolate(f, [0, 24], [2.3, 1], {...cl, easing: Easing.bezier(0.65, 0, 0.35, 1)});
  const w = 440;
  const h = (w * 813) / 1440;
  return (
    <Whip>
      <AbsoluteFill style={{alignItems: 'center', paddingTop: 250}}>
        <div style={{display: 'grid', gridTemplateColumns: `repeat(2, ${w}px)`, gap: 26, scale: `${z}`, transformOrigin: `${w / 2}px ${h / 2}px`, translate: `${((z - 1) / 1.3) * 233}px ${((z - 1) / 1.3) * 380}px`}}>
          {shots.map((s, i) => {
            const p = interpolate(f, [6 + i * 2, 14 + i * 2], [0, 1], cl);
            return (
              <div key={s} style={{position: 'relative', width: w, height: h, borderRadius: 16, overflow: 'hidden', boxShadow: '0 20px 50px rgba(0,0,0,0.5)', border: '2px solid rgba(255,255,255,0.2)', opacity: i === 0 ? 1 : p}}>
                <Img src={staticFile(`shots2x/${s}.png`)} style={{width: w, height: h}} />
                <div style={{position: 'absolute', left: 10, bottom: 10, background: 'rgba(4,32,31,0.88)', color: '#fff', fontFamily: FONT, fontWeight: 800, fontSize: 28, padding: '6px 14px', borderRadius: 10}}>{labels[i]}</div>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
      <div style={{position: 'absolute', left: 60, right: 60, top: 1385}}>
        <Kinetic text={title} size={96} delay={22} align="center" stagger={3} />
      </div>
    </Whip>
  );
};

export const VAbdm: React.FC<{m1Approved: boolean}> = ({m1Approved}) => {
  const f = useCurrentFrame();
  const pop = (d: number) => interpolate(f, [d, d + 10], [0, 1], {...cl, easing: Easing.bezier(0.34, 1.45, 0.64, 1)});
  return (
    <Whip>
      <AbsoluteFill style={{padding: '250px 70px 0', flexDirection: 'column', gap: 30}}>
        <div style={{alignSelf: 'flex-start'}}><Chip text="Ayushman Bharat Digital Mission" size={28} color={C.tealDeep} /></div>
        <Kinetic text="*ABDM* & *ABHA* inside the HMS" size={92} delay={3} />
        <div style={{marginTop: 20, width: 900, borderRadius: 32, padding: 40, boxSizing: 'border-box', background: `linear-gradient(160deg, ${C.teal}, ${C.tealDeep})`, boxShadow: '0 30px 80px rgba(20,184,166,0.45)', scale: `${pop(18)}`, opacity: pop(18), fontFamily: FONT, color: '#fff', display: 'flex', flexDirection: 'column', gap: 14}}>
          <div style={{fontWeight: 900, fontSize: 110, letterSpacing: -3, lineHeight: 1}}>M1</div>
          <div style={{fontWeight: 800, fontSize: 52}}>ABHA creation & verification</div>
          <div style={{alignSelf: 'flex-start', marginTop: 10, fontWeight: 900, fontSize: 36, color: '#04201f', background: m1Approved ? C.gold : '#ccfbf1', borderRadius: 999, padding: '12px 26px'}}>{m1Approved ? '✓ Approved by NHA' : 'Integrated · NHA certification in progress'}</div>
        </div>
        <div style={{display: 'flex', gap: 24, width: 900}}>
          {['M2', 'M3', 'M4'].map((m, i) => (
            <div key={m} style={{flex: 1, height: 250, borderRadius: 28, border: '3px dashed rgba(255,255,255,0.35)', background: 'rgba(255,255,255,0.07)', padding: 26, boxSizing: 'border-box', fontFamily: FONT, color: '#fff', scale: `${pop(34 + i * 6)}`, opacity: pop(34 + i * 6), display: 'flex', flexDirection: 'column', gap: 8}}>
              <div style={{fontWeight: 900, fontSize: 84, lineHeight: 1}}>{m}</div>
              <div style={{fontWeight: 800, fontSize: 34}}>Coming soon</div>
              <div style={{marginTop: 'auto', fontWeight: 700, fontSize: 26, color: C.soft}}>Directly in the HMS</div>
            </div>
          ))}
        </div>
      </AbsoluteFill>
    </Whip>
  );
};

export const VWhy: React.FC<{items: string[]}> = ({items}) => {
  const f = useCurrentFrame();
  return (
    <Whip>
      <AbsoluteFill style={{padding: '250px 70px 0', flexDirection: 'column', gap: 26}}>
        <Kinetic text={BRAND.builtFor} size={88} delay={0} stagger={3} />
        <div style={{display: 'flex', flexDirection: 'column', gap: 20, marginTop: 30, width: 880}}>
          {items.map((it, i) => {
            const d = 14 + i * 7;
            const p = interpolate(f, [d, d + 8], [0, 1], {...cl, easing: Easing.bezier(0.16, 1, 0.3, 1)});
            return (
              <div key={it} style={{display: 'flex', alignItems: 'center', gap: 22, background: 'rgba(255,255,255,0.09)', border: '1px solid rgba(255,255,255,0.16)', borderRadius: 24, padding: '24px 28px', opacity: p, translate: `${(1 - p) * -120}px 0px`, fontFamily: FONT, fontWeight: 800, fontSize: 42, color: '#fff'}}>
                <div style={{width: 56, height: 56, borderRadius: 28, background: C.teal, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 32, flexShrink: 0}}>✓</div>
                {it}
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </Whip>
  );
};

export const VCta: React.FC = () => {
  const f = useCurrentFrame();
  const glow = beatHit(f);
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 36, paddingBottom: 200}}>
      <PulseMark size={200} delay={0} />
      <div style={{opacity: interpolate(f, [6, 14], [0, 1], cl)}}><Wordmark size={104} /></div>
      <Kinetic text="Want this for / *your hospital?*" size={80} delay={10} align="center" />
      <div style={{marginTop: 20, display: 'flex', alignItems: 'center', gap: 20, fontFamily: FONT, fontWeight: 900, fontSize: 86, color: '#04201f', background: '#fff', borderRadius: 999, padding: '24px 50px', boxShadow: `0 0 ${30 + glow * 60}px rgba(94,234,212,${0.45 + glow * 0.45})`, scale: `${interpolate(f, [22, 32], [0, 1], {...cl, easing: Easing.bezier(0.34, 1.56, 0.64, 1)}) * (1 + 0.03 * glow)}`}}>
        <svg width={72} height={72} viewBox="0 0 24 24"><path fill={C.tealDeep} d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" /></svg>
        {BRAND.phone}
      </div>
      <Sub text="Call to book a live demo" delay={36} size={46} align="center" />
    </AbsoluteFill>
  );
};

// flash on drops
export const Flash: React.FC = () => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{background: '#fff', opacity: interpolate(f, [0, 5], [0.55, 0], cl), pointerEvents: 'none'}} />;
};

export const Watermark: React.FC = () => (
  <div style={{position: 'absolute', left: 70, top: 130, display: 'flex', alignItems: 'center', gap: 14, opacity: 0.9}}>
    <div style={{scale: '0.32', transformOrigin: 'left center', width: 64, height: 64, display: 'flex', alignItems: 'center'}}><PulseMark size={200} delay={-100} /></div>
    <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 32, color: '#fff'}}>{BRAND.companyA} <span style={{color: C.mint}}>{BRAND.companyB}</span> {BRAND.companyC}</div>
  </div>
);

export {Sequence};
