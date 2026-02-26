"use client";

/**
 * Demo page — showcases the SplineCharacter + CharacterOverlay system.
 *
 * This page renders a 3D character centered on a dark background with
 * animation trigger buttons underneath.  It demonstrates the full integration:
 *
 *   SplineCharacter  → renders the 3D scene
 *   useSplineCharacter → provides triggerAnimation() and isReady state
 *   CharacterOverlay  → optional caption bubble wrapping the character
 *
 * TO USE WITH YOUR OWN SCENE
 * --------------------------
 * 1. Replace SCENE_URL below with your Spline .splinecode export URL
 * 2. Update ANIMATIONS to match the event names in your Spline scene
 * 3. That's it — the rest is wired up automatically
 */

import { useState } from "react";
import SplineCharacter from "@/components/SplineCharacter";
import CharacterOverlay from "@/components/CharacterOverlay";
import { useSplineCharacter } from "@/hooks/useSplineCharacter";

// ── Configuration ──────────────────────────────────────────────────────────
// Replace this with your real Spline scene URL:
const SCENE_URL =
  "https://prod.spline.design/your-scene-url/scene.splinecode";

// Each entry maps a button label to a Spline event target name.
// These names must match what you configured in Spline's Events panel.
const ANIMATIONS = [
  { label: "Idle", name: "idle", caption: "Just chillin'..." },
  { label: "Wave", name: "wave", caption: "Hey there! 👋" },
  { label: "Talk", name: "talk", caption: "Let me tell you something..." },
  { label: "React", name: "react", caption: "Whoa!" },
];

// ── Page Component ─────────────────────────────────────────────────────────

export default function DemoPage() {
  const { splineRef, triggerAnimation, isReady } = useSplineCharacter();

  // Track active animation for button highlighting and caption text
  const [activeAnimation, setActiveAnimation] = useState(null);

  const handleTrigger = (anim) => {
    triggerAnimation(anim.name);
    setActiveAnimation(anim);
  };

  // Current caption text from the active animation (if any)
  const caption = activeAnimation?.caption ?? null;

  return (
    <div className="min-h-screen bg-neutral-950 flex flex-col items-center justify-center p-6 gap-8">
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-white tracking-tight">
          3D Character Demo
        </h1>
        <p className="text-neutral-400 text-sm max-w-md">
          Interactive 3D character powered by Spline. Click the buttons below
          to trigger animations.
        </p>
      </div>

      {/* Character with overlay */}
      <CharacterOverlay
        caption={caption}
        showCaption={!!caption}
        position="bottom-right"
      >
        <SplineCharacter
          ref={splineRef}
          sceneUrl={SCENE_URL}
          width="500px"
          height="500px"
          className="rounded-2xl bg-neutral-900"
          onLoad={() => console.log("[Demo] Spline scene loaded")}
        />
      </CharacterOverlay>

      {/* Animation trigger buttons */}
      <div className="flex flex-wrap justify-center gap-3">
        {ANIMATIONS.map((anim) => {
          const isActive = activeAnimation?.name === anim.name;
          return (
            <button
              key={anim.name}
              onClick={() => handleTrigger(anim)}
              disabled={!isReady}
              className={`
                px-5 py-2.5 rounded-lg text-sm font-medium
                transition-all duration-200
                disabled:opacity-40 disabled:cursor-not-allowed
                ${
                  isActive
                    ? "bg-white text-neutral-950 shadow-lg shadow-white/20"
                    : "bg-neutral-800 text-neutral-200 hover:bg-neutral-700"
                }
              `}
            >
              {anim.label}
            </button>
          );
        })}
      </div>

      {/* Status indicator */}
      <div className="flex items-center gap-2 text-xs text-neutral-500">
        <span
          className={`inline-block w-2 h-2 rounded-full ${
            isReady ? "bg-green-500" : "bg-amber-500 animate-pulse"
          }`}
        />
        {isReady ? "Scene loaded" : "Loading scene…"}
      </div>
    </div>
  );
}
