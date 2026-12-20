import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {C} from '../theme';

export const Bg: React.FC<{hue?: number}> = ({hue = 0}) => {
  const f = useCurrentFrame();
  const a = f / 90;
  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 40%, ${C.bg2} 0%, ${C.bg1} 70%)`}}>
      <div style={{position: 'absolute', width: 1100, height: 1100, borderRadius: '50%', left: 900 + Math.sin(a) * 160, top: -400 + Math.cos(a * 0.8) * 120, background: `radial-gradient(circle, rgba(20,184,166,0.35), transparent 65%)`, filter: 'blur(30px)', rotate: `${hue}deg`}} />
      <div style={{position: 'absolute', width: 900, height: 900, borderRadius: '50%', left: -300 + Math.cos(a * 0.7) * 140, top: 420 + Math.sin(a * 0.9) * 100, background: `radial-gradient(circle, rgba(251,113,133,0.16), transparent 65%)`, filter: 'blur(30px)'}} />
      <div style={{position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)', backgroundSize: '64px 64px', translate: `0px ${interpolate(f % 64, [0, 64], [0, 64])}px`}} />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.55) 100%)'}} />
    </AbsoluteFill>
  );
};
