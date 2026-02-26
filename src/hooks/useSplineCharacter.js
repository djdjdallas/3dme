"use client";

/**
 * useSplineCharacter — Hook for controlling a Spline character.
 *
 * HOW IT WORKS
 * ------------
 * This hook owns the ref that SplineCharacter writes to on load.  Through
 * that ref it can call `emitEvent` / `emitEventReverse` on any object in the
 * scene, which is how Spline exposes named interactions (hover, click, etc.).
 *
 * The `triggerAnimation` helper is the primary API — pass it the *event name*
 * you configured in Spline's Events panel and it fires the corresponding
 * animation.  If the scene hasn't loaded yet, the call is silently ignored
 * so callers don't need to guard against race conditions.
 *
 * USAGE
 * -----
 * ```jsx
 * import { useSplineCharacter } from "@/hooks/useSplineCharacter";
 * import SplineCharacter from "@/components/SplineCharacter";
 *
 * function MyPage() {
 *   const { splineRef, triggerAnimation, isReady } = useSplineCharacter();
 *
 *   return (
 *     <>
 *       <SplineCharacter
 *         ref={splineRef}
 *         sceneUrl="https://prod.spline.design/abc123/scene.splinecode"
 *       />
 *       <button onClick={() => triggerAnimation("wave")}>Wave</button>
 *     </>
 *   );
 * }
 * ```
 *
 * ADDING NEW ANIMATIONS
 * ---------------------
 * 1. Open your scene in Spline
 * 2. Select the object → Events panel → add an event (e.g. "Start" type)
 * 3. Name the event (e.g. "wave", "talk")
 * 4. Call `triggerAnimation("wave")` from your React code
 *
 * Spline event types reference:
 *   emitEvent("mouseDown", objectName)  — fires "Mouse Down" events
 *   emitEvent("mouseUp",   objectName)  — fires "Mouse Up" events
 *   emitEvent("mouseHover", objectName) — fires "Mouse Hover" events
 *   emitEvent("keyDown",   objectName)  — fires "Key Down" events
 *   emitEvent("start",     objectName)  — fires "Start" / on-load events
 *
 * The `triggerAnimation` helper defaults to "mouseDown" because it maps
 * naturally to "click to play" interactions.  Override via the second
 * parameter if you need a different Spline event type.
 */

import { useRef, useCallback, useState } from "react";

export function useSplineCharacter() {
  // Holds the Spline Application instance written by SplineCharacter's onLoad
  const splineRef = useRef(null);

  // Tracks whether the scene has loaded, useful for disabling buttons etc.
  const [isReady, setIsReady] = useState(false);

  /**
   * Callback to pass as `ref` (or use in onLoad) — marks the character as
   * ready once the Spline app instance is available.
   */
  const handleRef = useCallback((splineApp) => {
    splineRef.current = splineApp;
    setIsReady(true);
  }, []);

  /**
   * Fire a named animation / interaction on the Spline scene.
   *
   * @param {string} animationName — The name of the object or event target
   *   configured in Spline's Events panel.
   * @param {string} [eventType="mouseDown"] — The Spline event type to emit.
   *   Common values: "mouseDown", "mouseUp", "mouseHover", "keyDown", "start".
   */
  const triggerAnimation = useCallback((animationName, eventType = "mouseDown") => {
    const app = splineRef.current;
    if (!app) {
      // Scene hasn't loaded yet — silently ignore.
      console.warn(
        `[useSplineCharacter] Scene not ready. Cannot trigger "${animationName}".`
      );
      return;
    }

    try {
      app.emitEvent(eventType, animationName);
    } catch (err) {
      console.error(
        `[useSplineCharacter] Failed to trigger "${animationName}":`,
        err
      );
    }
  }, []);

  /**
   * Stop / reverse a named animation.  Useful for toggling states
   * (e.g. stop waving and return to idle).
   */
  const stopAnimation = useCallback((animationName, eventType = "mouseDown") => {
    const app = splineRef.current;
    if (!app) return;

    try {
      app.emitEventReverse(eventType, animationName);
    } catch (err) {
      console.error(
        `[useSplineCharacter] Failed to stop "${animationName}":`,
        err
      );
    }
  }, []);

  return {
    /** Pass this as the `ref` prop to SplineCharacter */
    splineRef: handleRef,
    /** true once the Spline scene has loaded */
    isReady,
    /** Fire a named animation — triggerAnimation("wave") */
    triggerAnimation,
    /** Reverse / stop a named animation — stopAnimation("wave") */
    stopAnimation,
  };
}
