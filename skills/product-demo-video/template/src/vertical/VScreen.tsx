import React from 'react';
import {Easing, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {C, FONT, IMG_H, IMG_W} from '../theme';
import {BRAND} from '../brand';

export type VCam = {at: number; x: number; y: number; cw: number};
export type VBox = {from: number; to?: number; x: number; y: number; w: number; h: number; label?: string};
export type VCut = {from: number; to?: number; x: number; y: number; w: number; h: number; dy?: number};
export type VClick = {at: number; x: number; y: number; fromX?: number; fromY?: number};

const ease = Easing.bezier(0.7, 0, 0.2, 1);
const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const MAX_PX = 1.7; // never show a source pixel larger than this (2x pre-upscaled source keeps it sharp)

export const vcamAt = (f: number, cams: VCam[]): VCam => {
  if (cams.length === 1) return cams[0];
  let i = 0;
  while (i < cams.length - 2 && f > cams[i + 1].at) i++;
  const a = cams[i];
  const b = cams[i + 1];
  const t = interpolate(f, [a.at, b.at], [0, 1], {...cl, easing: ease});
  return {at: f, x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, cw: a.cw * Math.pow(b.cw / a.cw, t)};
};

export const VScreen: React.FC<{src: string; W: number; maxH: number; cams: VCam[]; boxes?: VBox[]; cuts?: VCut[]; clicks?: VClick[]}> = ({src, W, maxH, cams, boxes = [], cuts = [], clicks = []}) => {
  const f = useCurrentFrame();
  const cam = vcamAt(f, cams);
  const s = Math.min(W / cam.cw, MAX_PX);
  const H = Math.min(maxH, IMG_H * s);
  let tx = W / 2 - cam.x * s;
  let ty = H / 2 - cam.y * s;
  tx = Math.min(0, Math.max(W - IMG_W * s, tx));
  ty = Math.min(0, Math.max(H - IMG_H * s, ty));
  const bar = 40;
  const file = staticFile(`shots2x/${src}.png`);
  return (
    <div style={{position: 'relative', width: W, height: H + bar}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 26, overflow: 'hidden', background: '#fff', boxShadow: '0 40px 100px rgba(0,0,0,0.6), 0 0 0 2px rgba(255,255,255,0.18)'}}>
        <div style={{height: bar, background: '#eef2f3', display: 'flex', alignItems: 'center', gap: 9, paddingLeft: 18}}>
          {['#ff5f57', '#febc2e', '#28c840'].map((c) => (
            <div key={c} style={{width: 13, height: 13, borderRadius: 7, background: c}} />
          ))}
          <div style={{marginLeft: 16, fontFamily: FONT, fontSize: 18, fontWeight: 700, color: '#5b6b70'}}>{BRAND.product} · {BRAND.company}</div>
        </div>
        <div style={{position: 'relative', width: W, height: H, overflow: 'hidden'}}>
          <Img src={file} style={{position: 'absolute', left: tx, top: ty, width: IMG_W * s, height: IMG_H * s, maxWidth: 'none'}} />
          {boxes.map((b, i) => {
            const on = interpolate(f, [b.from, b.from + 6], [0, 1], cl) * (b.to ? interpolate(f, [b.to - 5, b.to], [1, 0], cl) : 1);
            if (on <= 0) return null;
            return (
              <div key={i} style={{position: 'absolute', left: tx + b.x * s, top: ty + b.y * s, width: b.w * s, height: b.h * s, borderRadius: 12, border: `4px solid ${C.pulse}`, boxShadow: `0 0 0 3000px rgba(4,32,31,${0.5 * on}), 0 0 26px rgba(251,113,133,0.9)`, opacity: on, scale: `${interpolate(on, [0, 1], [1.2, 1])}`}}>
                {b.label && <div style={{position: 'absolute', left: -4, top: -58, background: C.pulse, color: '#fff', fontFamily: FONT, fontWeight: 900, fontSize: 32, padding: '6px 16px', borderRadius: 12, whiteSpace: 'nowrap'}}>{b.label}</div>}
              </div>
            );
          })}
          {clicks.map((c, i) => (
            <VCursor key={i} c={c} s={s} tx={tx} ty={ty} />
          ))}
        </div>
      </div>
      {cuts.map((c, i) => {
        const p = interpolate(f, [c.from, c.from + 10], [0, 1], {...cl, easing: Easing.bezier(0.34, 1.5, 0.64, 1)});
        const out = c.to ? interpolate(f, [c.to - 6, c.to], [1, 0], cl) : 1;
        if (p <= 0 || out <= 0) return null;
        const cs = Math.min(MAX_PX * 1.15, (W * 0.8) / c.w); // pop-out scale, capped for sharpness
        const w = c.w * cs;
        const h = c.h * cs;
        const cx = tx + (c.x + c.w / 2) * s;
        const cy = ty + (c.y + c.h / 2) * s + bar + (c.dy ?? -120) * p;
        return (
          <div key={i} style={{position: 'absolute', left: Math.min(W - w + 20, Math.max(-20, cx - w / 2)), top: cy - h / 2, width: w, height: h, scale: `${0.5 + 0.5 * p}`, opacity: out * p, borderRadius: 20, overflow: 'hidden', boxShadow: `0 30px 80px rgba(0,0,0,0.55), 0 0 0 4px ${C.mint}`, zIndex: 5}}>
            <Img src={file} style={{position: 'absolute', width: IMG_W * cs, height: IMG_H * cs, left: -c.x * cs, top: -c.y * cs, maxWidth: 'none'}} />
          </div>
        );
      })}
    </div>
  );
};

const VCursor: React.FC<{c: VClick; s: number; tx: number; ty: number}> = ({c, s, tx, ty}) => {
  const f = useCurrentFrame();
  const start = c.at - 18;
  if (f < start - 2) return null;
  const t = interpolate(f, [start, c.at], [0, 1], {...cl, easing: ease});
  const fx = c.fromX ?? c.x - 200;
  const fy = c.fromY ?? c.y + 200;
  const px = tx + (fx + (c.x - fx) * t) * s;
  const py = ty + (fy + (c.y - fy) * t) * s;
  const press = interpolate(f, [c.at, c.at + 3, c.at + 7], [1, 0.8, 1], cl);
  const ring = interpolate(f, [c.at, c.at + 14], [0, 1], cl);
  const fade = interpolate(f, [c.at + 24, c.at + 32], [1, 0], cl);
  return (
    <div style={{position: 'absolute', left: px, top: py, opacity: fade, zIndex: 10}}>
      {f >= c.at && <div style={{position: 'absolute', left: -50 * ring, top: -50 * ring, width: 100 * ring, height: 100 * ring, borderRadius: '50%', border: `5px solid ${C.mint}`, opacity: 1 - ring}} />}
      <svg width={56} height={56} viewBox="0 0 24 24" style={{scale: `${press}`, transformOrigin: '0 0', filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.45))'}}>
        <path d="M3 2 L3 19 L8 14.5 L11.5 22 L14.5 20.6 L11 13.3 L18 13.3 Z" fill="#111" stroke="#fff" strokeWidth={1.4} strokeLinejoin="round" />
      </svg>
    </div>
  );
};
