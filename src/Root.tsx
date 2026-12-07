import React from "react";
import {Composition} from "remotion";
import {OSRealitasIntro} from "./compositions/OSRealitasIntro";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="OSRealitasIntro"
        component={OSRealitasIntro}
        durationInFrames={150}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
