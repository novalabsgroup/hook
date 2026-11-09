// Renders one SVG from public/clients/bushra/logo to PNG at any size (transparent unless bg is set).
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";

export type SvgPngProps = { src: string; w: number; h: number; bg?: string; pad?: number };
export const BBSvgPng: React.FC<SvgPngProps> = ({ src, bg, pad = 0 }) => (
  <AbsoluteFill style={{ background: bg ?? "transparent", padding: pad }}>
    <Img src={staticFile(`clients/bushra/logo/${src}`)} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
  </AbsoluteFill>
);
