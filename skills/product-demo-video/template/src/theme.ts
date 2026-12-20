import {loadFont} from '@remotion/fonts';
import {staticFile} from 'remotion';

const weights: Array<[string, string]> = [
  ['500', 'Inter-Medium.otf'],
  ['600', 'Inter-SemiBold.otf'],
  ['700', 'Inter-Bold.otf'],
  ['800', 'Inter-ExtraBold.otf'],
  ['900', 'Inter-Black.otf'],
];
for (const [w, f] of weights) {
  loadFont({family: 'InterLocal', url: staticFile(`fonts/${f}`), weight: w});
}

export const FONT = 'InterLocal, Inter, sans-serif';
export const C = {
  bg1: '#04201f',
  bg2: '#0b3b38',
  teal: '#14b8a6',
  tealDeep: '#0f766e',
  mint: '#5eead4',
  pulse: '#fb7185',
  gold: '#fbbf24',
  white: '#ffffff',
  soft: 'rgba(255,255,255,0.72)',
  glass: 'rgba(255,255,255,0.08)',
};
export const IMG_W = 1440;
export const IMG_H = 813;
export const FPS = 30;
