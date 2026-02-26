"use client";

/**
 * SplineCharacter — Reusable 3D character component powered by Spline.
 *
 * HOW IT WORKS
 * ------------
 * Spline scenes are hosted remotely and streamed into the browser at runtime,
 * so there are zero heavy 3D assets in the JS bundle.  The component lazy-loads
 * the Spline viewer with `next/dynamic` (ssr: false) because Spline relies on
 * browser-only APIs (WebGL, canvas) that would crash during server rendering.
 *
 * PROPS
 * -----
 * @param {string}   sceneUrl   — The .splinecode URL exported from Spline.
 * @param {string}   [width]    — CSS width  (default "100%").
 * @param {string}   [height]   — CSS height (default "100%").
 * @param {function} [onLoad]   — Callback fired once the scene is ready.
 *                                  Receives the Spline Application instance.
 * @param {string}   [className]— Extra Tailwind / CSS classes for the wrapper.
 *
 * USAGE
 * -----
 * ```jsx
 * import SplineCharacter from "@/components/SplineCharacter";
 *
 * <SplineCharacter
 *   sceneUrl="https://prod.spline.design/abc123/scene.splinecode"
 *   width="400px"
 *   height="500px"
 *   onLoad={(splineApp) => console.log("Ready!", splineApp)}
 * />
 * ```
 *
 * REPLACING THE PLACEHOLDER URL
 * -----------------------------
 * 1. Open your project in spline.design
 * 2. Click "Export" → "Code" → copy the .splinecode URL
 * 3. Pass that URL as the `sceneUrl` prop
 */

import { forwardRef, useState, useCallback } from "react";
import dynamic from "next/dynamic";

// Lazy-load the Spline viewer — ssr:false prevents server-side import of
// browser-only WebGL code.  The `loading` slot shows a skeleton while the
// chunk downloads.
const Spline = dynamic(() => import("@splinetool/react-spline"), {
  ssr: false,
  loading: () => <SplineSkeleton />,
});

/**
 * Skeleton placeholder shown while the Spline runtime JS is downloading
 * and the 3D scene is streaming in.
 */
function SplineSkeleton() {
  return (
    <div className="flex items-center justify-center w-full h-full min-h-[200px]">
      <div className="flex flex-col items-center gap-3">
        {/* Pulsing circle mimics a loading avatar */}
        <div className="w-24 h-24 rounded-full bg-neutral-800 animate-pulse" />
        <div className="w-32 h-3 rounded bg-neutral-800 animate-pulse" />
        <div className="w-20 h-3 rounded bg-neutral-800 animate-pulse" />
      </div>
    </div>
  );
}

const SplineCharacter = forwardRef(function SplineCharacter(
  { sceneUrl, width = "100%", height = "100%", onLoad, className = "" },
  ref
) {
  const [isLoaded, setIsLoaded] = useState(false);

  // Called by Spline once the scene finishes loading.
  // We store the Application instance on the forwarded ref so parent
  // components (or the useSplineCharacter hook) can call methods on it.
  const handleLoad = useCallback(
    (splineApp) => {
      setIsLoaded(true);

      // Attach the app instance to the ref for external control
      if (ref) {
        if (typeof ref === "function") {
          ref(splineApp);
        } else {
          ref.current = splineApp;
        }
      }

      // Forward to the consumer's onLoad callback
      onLoad?.(splineApp);
    },
    [ref, onLoad]
  );

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ width, height }}
    >
      {/* Show skeleton overlay until the scene reports ready */}
      {!isLoaded && (
        <div className="absolute inset-0 z-10">
          <SplineSkeleton />
        </div>
      )}

      <Spline scene={sceneUrl} onLoad={handleLoad} />
    </div>
  );
});

SplineCharacter.displayName = "SplineCharacter";

export default SplineCharacter;
