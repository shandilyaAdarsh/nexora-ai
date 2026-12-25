"use client";

import * as React from "react";
import dynamic from "next/dynamic";

const NeuralHeroScene = dynamic(
  () =>
    import("./neural-hero-scene").then((mod) => ({
      default: mod.NeuralHeroScene,
    })),
  { ssr: false }
);

function StaticNeuralFallback() {
  return (
    <div
      className="relative flex h-full w-full items-center justify-center"
      aria-hidden="true"
    >
      <div className="absolute h-64 w-64 rounded-full bg-[#9C7BFF]/15 blur-3xl" />
      <div className="absolute h-48 w-48 translate-x-10 -translate-y-8 rounded-full bg-[#65D6FF]/12 blur-3xl" />
      <svg
        viewBox="0 0 360 360"
        className="relative h-[86%] w-[86%] max-w-[440px]"
        fill="none"
      >
        <circle
          cx="180"
          cy="180"
          r="138"
          stroke="rgba(156,123,255,0.22)"
          strokeDasharray="4 8"
        />
        <circle cx="180" cy="180" r="96" stroke="rgba(101,214,255,0.18)" />
        <polygon
          points="180,82 262,130 262,230 180,278 98,230 98,130"
          stroke="rgba(156,123,255,0.45)"
          strokeWidth="1.2"
        />
        <line x1="180" y1="82" x2="180" y2="278" stroke="rgba(101,214,255,0.25)" />
        <line x1="98" y1="130" x2="262" y2="230" stroke="rgba(156,123,255,0.28)" />
        <line x1="262" y1="130" x2="98" y2="230" stroke="rgba(156,214,255,0.28)" />
        {[
          [180, 82, "#9C7BFF"],
          [262, 130, "#65D6FF"],
          [262, 230, "#F5F5FA"],
          [180, 278, "#9C7BFF"],
          [98, 230, "#65D6FF"],
          [98, 130, "#F5F5FA"],
          [180, 180, "#9C7BFF"],
        ].map(([cx, cy, fill], i) => (
          <circle
            key={i}
            cx={cx as number}
            cy={cy as number}
            r={i === 6 ? 7 : 4.5}
            fill={fill as string}
          />
        ))}
      </svg>
    </div>
  );
}

class SceneErrorBoundary extends React.Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; fallback: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}

export function HeroNeuralWrapper() {
  const [enableWebGL, setEnableWebGL] = React.useState(false);

  React.useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const id = window.requestAnimationFrame(() => {
      try {
        const canvas = document.createElement("canvas");
        const gl =
          canvas.getContext("webgl2") || canvas.getContext("webgl");
        if (gl) setEnableWebGL(true);
      } catch {
        setEnableWebGL(false);
      }
    });
    return () => window.cancelAnimationFrame(id);
  }, []);

  if (!enableWebGL) {
    return <StaticNeuralFallback />;
  }

  return (
    <SceneErrorBoundary fallback={<StaticNeuralFallback />}>
      <div className="relative h-full w-full">
        <div
          className="pointer-events-none absolute inset-0 m-auto h-[65%] w-[65%] rounded-full bg-[#9C7BFF]/15 blur-[90px]"
          aria-hidden="true"
        />
        <NeuralHeroScene />
      </div>
    </SceneErrorBoundary>
  );
}
