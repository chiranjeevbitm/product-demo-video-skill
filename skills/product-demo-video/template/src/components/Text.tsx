import React from 'react';
import {Easing, interpolate, useCurrentFrame} from 'remotion';
import {C, FONT} from '../theme';

const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

// Word-by-word pop. Wrap a word in *stars* to colour it.
export const Kinetic: React.FC<{text: string; size?: number; delay?: number; stagger?: number; weight?: number; align?: 'left' | 'center'; color?: string; accent?: string; lineHeight?: number}> = ({text, size = 72, delay = 0, stagger = 3, weight = 800, align = 'left', color = C.white, accent = C.mint, lineHeight = 1.08}) => {
  const f = useCurrentFrame();
  const words = text.split(' ');
  return (
    <div style={{fontFamily: FONT, fontWeight: weight, fontSize: size, lineHeight, color, letterSpacing: -size * 0.02, textAlign: align, display: 'flex', flexWrap: 'wrap', justifyContent: align === 'center' ? 'center' : 'flex-start', columnGap: size * 0.26}}>
      {words.map((w, i) => {
        if (w === '/') return <div key={i} style={{flexBasis: '100%', height: 0}} />;
        const st = delay + i * stagger;
        const p = interpolate(f, [st, st + 10], [0, 1], {...cl, easing: Easing.bezier(0.2, 0.9, 0.3, 1.2)});
        const hi = w.startsWith('*');
        const clean = w.replace(/\*/g, '');
        return (
          <span key={i} style={{display: 'inline-block', opacity: p, translate: `0px ${(1 - p) * size * 0.6}px`, filter: `blur(${(1 - p) * 8}px)`, color: hi ? accent : undefined}}>
            {clean}
          </span>
        );
      })}
    </div>
  );
};

export const Chip: React.FC<{text: string; delay?: number; color?: string; size?: number; icon?: string}> = ({text, delay = 0, color = C.teal, size = 28, icon}) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [delay, delay + 12], [0, 1], {...cl, easing: Easing.bezier(0.34, 1.56, 0.64, 1)});
  return (
    <div style={{display: 'inline-flex', alignItems: 'center', gap: 10, fontFamily: FONT, fontWeight: 800, fontSize: size, color: '#fff', background: color, padding: `${size * 0.32}px ${size * 0.7}px`, borderRadius: 999, scale: `${p}`, opacity: p, textTransform: 'uppercase', letterSpacing: 1.5, boxShadow: '0 10px 30px rgba(0,0,0,0.25)', transformOrigin: 'left center', alignSelf: 'flex-start'}}>
      {icon && <span>{icon}</span>}
      {text}
    </div>
  );
};

export const Sub: React.FC<{text: string; delay?: number; size?: number; align?: 'left' | 'center'}> = ({text, delay = 0, size = 36, align = 'left'}) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [delay, delay + 14], [0, 1], {...cl, easing: Easing.bezier(0.16, 1, 0.3, 1)});
  return <div style={{fontFamily: FONT, fontWeight: 600, fontSize: size, lineHeight: 1.3, color: C.soft, opacity: p, translate: `0px ${(1 - p) * 20}px`, textAlign: align}}>{text}</div>;
};
