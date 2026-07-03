import React from "react";
import { Composition } from "remotion";
import { FickerVideo, FICKER_DURATION } from "./FickerVideo";
import { SceneHome } from "./scenes/SceneHome";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="FickerPromo"
        component={FickerVideo}
        durationInFrames={FICKER_DURATION}
        fps={30}
        width={1920}
        height={1080}
      />
      {/* usada só para (re)gerar o snapshot 2x do painel: remotion still HomeStill public/dash-hires.png --scale=2 */}
      <Composition id="HomeStill" component={SceneHome} durationInFrames={60} fps={30} width={1920} height={1080} />
    </>
  );
};
