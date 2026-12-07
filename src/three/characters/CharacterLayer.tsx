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

/**
 * Renders one original SVG layer on the shared 600x1000 master artboard.
 * All parts therefore retain the same coordinate system and can be nested
 * inside joint groups without reconstructing cropped-image offsets.
 */
export const CharacterLayer: React.FC<CharacterLayerProps> = ({
  id,
  rotation = 0,
  opacity = 1,
  zIndex = 1,
  visible = true,
  pivotOverride,
}) => {
  const asset = assetsById.get(id);
  if (!asset || !visible) return null;

  const pivot = pivotOverride ?? asset.pivot?.canvas ?? [300, 500];
  return (
    <Img
      src={staticFile(`assets/character-rig-v2/${asset.svg_source}`)}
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
