import React from "react";
import {Composition} from "remotion";
import {OSRealitasIntro} from "./compositions/OSRealitasIntro";
import {CharacterRigDemo} from "./compositions/CharacterRigDemo";
import {CharacterRigInteractionDemo} from "./compositions/CharacterRigInteractionDemo";
import {CharacterActingDemo} from "./compositions/CharacterActingDemo";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition id="OSRealitasPortrait" component={OSRealitasIntro} durationInFrames={150} fps={30} width={1080} height={1920}/>
      <Composition id="OSRealitasLandscape" component={OSRealitasIntro} durationInFrames={150} fps={30} width={1920} height={1080}/>
      <Composition id="OSRealitasCharacterRigPortrait" component={CharacterRigDemo} durationInFrames={300} fps={30} width={1080} height={1920}/>
      <Composition id="OSRealitasCharacterRigLandscape" component={CharacterRigDemo} durationInFrames={300} fps={30} width={1920} height={1080}/>
      <Composition id="OSRealitasCharacterRigInteractionPortrait" component={CharacterRigInteractionDemo} durationInFrames={270} fps={30} width={1080} height={1920}/>
      <Composition id="OSRealitasCharacterRigInteractionLandscape" component={CharacterRigInteractionDemo} durationInFrames={270} fps={30} width={1920} height={1080}/>
      <Composition id="OSRealitasCharacterActingPortrait" component={CharacterActingDemo} durationInFrames={270} fps={30} width={1080} height={1920}/>
      <Composition id="OSRealitasCharacterActingLandscape" component={CharacterActingDemo} durationInFrames={270} fps={30} width={1920} height={1080}/>
    </>
  );
};
