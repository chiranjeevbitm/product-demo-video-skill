import React from 'react';
import {interpolate, useCurrentFrame, Easing} from 'remotion';
import {C, FONT} from '../theme';
import {BRAND} from '../brand';

// Original mark: rounded square with a heartbeat line drawing across it.
export const PulseMark: React.FC<{size?: number; delay?: number}> = ({size = 160, delay = 0}) => {
  const f = useCurrentFrame() - delay;
  const draw = interpolate(f, [0, 28], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.65, 0, 0.35, 1)});
  const pop = interpolate(f, [0, 14], [0.4, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.34, 1.56, 0.64, 1)});
  const beat = 1 + 0.05 * Math.max(0, Math.sin(((f - 30) / 30) * Math.PI * 2)) * (f > 30 ? 1 : 0);
  return (
    <div style={{width: size, height: size, borderRadius: size * 0.26, background: `linear-gradient(135deg, ${C.teal}, ${C.tealDeep})`, boxShadow: `0 20px 60px rgba(20,184,166,0.45), inset 0 2px 0 rgba(255,255,255,0.25)`, scale: `${pop * beat}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <svg width={size * 0.78} height={size * 0.5} viewBox="0 0 100 60">
        <path d="M2 32 H28 L36 14 L46 50 L56 6 L64 32 H98" fill="none" stroke="white" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={draw} />
      </svg>
    </div>
  );
};

export const Wordmark: React.FC<{size?: number}> = ({size = 64}) => (
  <div style={{fontFamily: FONT, fontWeight: 800, fontSize: size, color: C.white, letterSpacing: -1}}>
    {BRAND.companyA} <span style={{color: C.mint}}>{BRAND.companyB}</span> {BRAND.companyC}
  </div>
);
