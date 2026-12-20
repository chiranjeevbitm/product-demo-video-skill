import React from 'react';
import {Composition} from 'remotion';
import {Timeline, total} from './Timeline';
import {LONG, SHORT} from './cuts';
import './theme';
import {VerticalVideo, V_TOTAL} from './vertical/VCut';

type P = {m1Approved: boolean};
const LongVideo: React.FC<P> = ({m1Approved}) => <Timeline items={LONG} music="audio/music_long.wav" m1Approved={m1Approved} />;
const ShortVideo: React.FC<P> = ({m1Approved}) => <Timeline items={SHORT} music="audio/music_short.wav" m1Approved={m1Approved} />;

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="ITM-HMS-Long" component={LongVideo} durationInFrames={total(LONG)} fps={30} width={1920} height={1080} defaultProps={{m1Approved: false}} />
    <Composition id="ITM-HMS-Short" component={ShortVideo} durationInFrames={total(SHORT)} fps={30} width={1920} height={1080} defaultProps={{m1Approved: false}} />
    <Composition id="ITM-HMS-Vertical" component={VerticalVideo} durationInFrames={V_TOTAL} fps={30} width={1080} height={1920} defaultProps={{m1Approved: false}} />
  </>
);
