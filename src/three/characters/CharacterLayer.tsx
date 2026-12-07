import React from "react";
import {Img, staticFile} from "remotion";
import manifest from "./character-rig-v2/manifest.json";

type ManifestAsset = {
  id: string;
  svg_source: string;
  pivot?: {canvas?: [number, number]};
};

const assets = manifest.assets as unknown as ManifestAsset[];
const assetsById = new Map(assets.map((asset) => [asset.id, asset]));

export type CharacterLayerProps = {
  id: string;
  rotation?: number;
  opacity?: number;
  zIndex?: number;
  visible?: boolean;
  pivotOverride?: [number, number];
};

/** Renders an original or generated SVG on the common 600x1000 artboard. */
export const CharacterLayer: React.FC<CharacterLayerProps> = ({
  id,
  rotation = 0,
  opacity = 1,
  zIndex = 1,
  visible = true,
  pivotOverride,
}) => {
  const asset = assetsById.get(id);
  const source = asset?.svg_source ?? `${id}.svg`;
  const pivot = pivotOverride ?? asset?.pivot?.canvas ?? [300, 500];
  if (!visible) return null;

  return (
    <Img
      src={staticFile(`assets/character-rig-v2/${source}`)}
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        width: 600,
        height: 1000,
        objectFit: "fill",
        opacity,
        zIndex,
        transform: rotation === 0 ? undefined : `rotate(${rotation}rad)`,
        transformOrigin: `${pivot[0]}px ${pivot[1]}px`,
        pointerEvents: "none",
        userSelect: "none",
      }}
    />
  );
};
