import React from 'react';
import {Easing, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {C, FONT, IMG_H, IMG_W} from '../theme';
import {BRAND} from '../brand';

export type Cam = {at: number; x: number; y: number; z: number};
export type Box = {from: number; to?: number; x: number; y: number; w: number; h: number; label?: string};
export type Cut = {from: number; to?: number; x: number; y: number; w: number; h: number; scale?: number; dx?: number; dy?: number};
export type Click = {at: number; x: number; y: number; fromX?: number; fromY?: number};

const ease = Easing.bezier(0.65, 0, 0.35, 1);
const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export const camAt = (frame: number, cams: Cam[]) => {
  if (cams.length === 0) return {x: IMG_W / 2, y: IMG_H / 2, z: 1};
  if (cams.length === 1) return cams[0];
  const at = cams.map((c) => c.at);
  const o = {...cl, easing: ease};
  // piecewise: hold between keys handled by duplicate keys
  let i = 0;
  while (i < cams.length - 2 && frame > cams[i + 1].at) i++;
  const a = cams[i];
  const b = cams[i + 1];
  const t = interpolate(frame, [a.at, b.at], [0, 1], o);
  void at;
  return {x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, z: a.z * Math.pow(b.z / a.z, t)};
};

export const Screen: React.FC<{
  src: string;
  width: number;
  cams?: Cam[];
  boxes?: Box[];
  cuts?: Cut[];
  clicks?: Click[];
  tilt?: number;
  chrome?: boolean;
}> = ({src, width, cams = [], boxes = [], cuts = [], clicks = [], tilt = 0, chrome = true}) => {
  const f = useCurrentFrame();
  const s = width / IMG_W;
  const height = IMG_H * s;
  const cam = camAt(f, cams);
  const z = cam.z;
  // translate so focus point sits at center, clamp to edges
  let tx = width / 2 - cam.x * s * z;
  let ty = height / 2 - cam.y * s * z;
  tx = Math.min(0, Math.max(width - width * z, tx));
  ty = Math.min(0, Math.max(height - height * z, ty));
  const barH = chrome ? 44 : 0;
  return (
    <div style={{width, height: height + barH, borderRadius: 22, overflow: 'visible', position: 'relative', rotate: `y ${tilt}deg`, transformStyle: 'preserve-3d'}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 22, overflow: 'hidden', background: '#fff', boxShadow: '0 40px 120px rgba(0,0,0,0.55), 0 0 0 1px rgba(255,255,255,0.15)'}}>
        {chrome && (
          <div style={{height: barH, background: '#eef2f3', display: 'flex', alignItems: 'center', gap: 10, paddingLeft: 18, borderBottom: '1px solid #dfe5e7'}}>
            {['#ff5f57', '#febc2e', '#28c840'].map((c) => (
              <div key={c} style={{width: 14, height: 14, borderRadius: 7, background: c}} />
            ))}
            <div style={{marginLeft: 24, height: 26, borderRadius: 13, background: '#fff', padding: '0 18px', display: 'flex', alignItems: 'center', fontFamily: FONT, fontSize: 15, fontWeight: 600, color: '#5b6b70'}}>{BRAND.product} · by {BRAND.company}</div>
          </div>
        )}
        <div style={{position: 'relative', width, height, overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: 0, top: 0, width: width, height, transformOrigin: '0 0', transform: `translate(${tx}px, ${ty}px) scale(${z})`}}>
            <Img src={staticFile(`shots/${src}.png`)} style={{width, height, display: 'block'}} />
            {boxes.map((b, i) => {
              const on = interpolate(f, [b.from, b.from + 8], [0, 1], cl) * (b.to ? interpolate(f, [b.to - 6, b.to], [1, 0], cl) : 1);
              if (on <= 0) return null;
              return (
                <div key={i} style={{position: 'absolute', left: b.x * s, top: b.y * s, width: b.w * s, height: b.h * s, borderRadius: 10 / z, border: `${3 / z}px solid ${C.pulse}`, boxShadow: `0 0 0 ${2000}px rgba(4,32,31,${0.45 * on}), 0 0 ${24 / z}px rgba(251,113,133,0.8)`, opacity: on, scale: `${interpolate(on, [0, 1], [1.15, 1])}`}}>
                  {b.label && (
                    <div style={{position: 'absolute', left: 0, top: -46 / z, transformOrigin: '0 100%', scale: `${1 / z}`, background: C.pulse, color: '#fff', fontFamily: FONT, fontWeight: 800, fontSize: 26, padding: '6px 14px', borderRadius: 10, whiteSpace: 'nowrap'}}>{b.label}</div>
                  )}
                </div>
              );
            })}
          </div>
          {clicks.map((c, i) => (
            <Cursor key={i} c={c} s={s} tx={tx} ty={ty} z={z} />
          ))}
        </div>
      </div>
      {cuts.map((c, i) => (
        <CutOut key={i} c={c} src={src} s={s} tx={tx} ty={ty} z={z} barH={barH} />
      ))}
    </div>
  );
};

const CutOut: React.FC<{c: Cut; src: string; s: number; tx: number; ty: number; z: number; barH: number}> = ({c, src, s, tx, ty, z, barH}) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [c.from, c.from + 14], [0, 1], {...cl, easing: Easing.bezier(0.34, 1.4, 0.64, 1)});
  const out = c.to ? interpolate(f, [c.to - 8, c.to], [1, 0], cl) : 1;
  if (p <= 0 || out <= 0) return null;
  const sc = c.scale ?? 1.6;
  const w = c.w * s * z;
  const h = c.h * s * z;
  const x0 = tx + c.x * s * z;
  const y0 = ty + c.y * s * z + barH;
  return (
    <div style={{position: 'absolute', left: x0 + (c.dx ?? 0) * p, top: y0 + (c.dy ?? -40) * p, width: w, height: h, transformOrigin: 'center', scale: `${1 + (sc - 1) * p}`, opacity: out, borderRadius: 16, overflow: 'hidden', boxShadow: `0 ${30 * p}px ${80 * p}px rgba(0,0,0,0.5), 0 0 0 3px ${C.mint}`, zIndex: 5}}>
      <Img src={staticFile(`shots/${src}.png`)} style={{position: 'absolute', width: IMG_W * s * z, height: IMG_H * s * z, left: -c.x * s * z, top: -c.y * s * z, maxWidth: 'none'}} />
    </div>
  );
};

const Cursor: React.FC<{c: Click; s: number; tx: number; ty: number; z: number}> = ({c, s, tx, ty, z}) => {
  const f = useCurrentFrame();
  const start = c.at - 24;
  if (f < start - 2) return null;
  const t = interpolate(f, [start, c.at], [0, 1], {...cl, easing: ease});
  const fx = c.fromX ?? c.x + 260;
  const fy = c.fromY ?? c.y + 180;
  const ix = fx + (c.x - fx) * t;
  const iy = fy + (c.y - fy) * t;
  const px = tx + ix * s * z;
  const py = ty + iy * s * z;
  const press = interpolate(f, [c.at, c.at + 4, c.at + 9], [1, 0.8, 1], cl);
  const ring = interpolate(f, [c.at, c.at + 18], [0, 1], cl);
  const fade = interpolate(f, [c.at + 30, c.at + 40], [1, 0], cl);
  return (
    <div style={{position: 'absolute', left: px, top: py, opacity: fade, zIndex: 10}}>
      {f >= c.at && <div style={{position: 'absolute', left: -40 * ring, top: -40 * ring, width: 80 * ring, height: 80 * ring, borderRadius: '50%', border: `4px solid ${C.mint}`, opacity: 1 - ring}} />}
      <svg width={44} height={44} viewBox="0 0 24 24" style={{scale: `${press}`, transformOrigin: '0 0', filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.4))'}}>
        <path d="M3 2 L3 19 L8 14.5 L11.5 22 L14.5 20.6 L11 13.3 L18 13.3 Z" fill="#111" stroke="#fff" strokeWidth={1.4} strokeLinejoin="round" />
      </svg>
    </div>
  );
};
