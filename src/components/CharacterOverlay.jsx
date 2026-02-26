"use client";

/**
 * CharacterOverlay — Wraps SplineCharacter with an optional caption / speech
 * bubble that can be positioned in any corner.
 *
 * Great for dialogue callouts, tooltips, or branding text next to a 3D
 * character embed.
 *
 * PROPS
 * -----
 * @param {string}  caption      — Text to display in the bubble.
 * @param {boolean} [showCaption] — Toggle the bubble on/off (default true).
 * @param {string}  [position]   — Corner placement:
 *                                  "bottom-left" | "bottom-right" (default)
 *                                  | "top-left" | "top-right"
 * @param {React.ReactNode} children — Typically a <SplineCharacter />.
 * @param {string}  [className]  — Extra classes on the outer wrapper.
 *
 * USAGE
 * -----
 * ```jsx
 * <CharacterOverlay caption="Hey there!" position="bottom-right">
 *   <SplineCharacter sceneUrl="..." width="400px" height="500px" />
 * </CharacterOverlay>
 * ```
 */

/**
 * Maps position prop values to Tailwind positioning classes.
 * Using a lookup keeps the JSX clean and makes it trivial to add new positions.
 */
const POSITION_CLASSES = {
  "bottom-left": "bottom-4 left-4",
  "bottom-right": "bottom-4 right-4",
  "top-left": "top-4 left-4",
  "top-right": "top-4 right-4",
};

/**
 * Tail direction for the speech-bubble triangle.
 * Bottom positions point the tail downward; top positions point it upward.
 */
const TAIL_CLASSES = {
  "bottom-left":
    "after:absolute after:bottom-0 after:left-4 after:translate-y-full after:border-8 after:border-transparent after:border-t-neutral-900",
  "bottom-right":
    "after:absolute after:bottom-0 after:right-4 after:translate-y-full after:border-8 after:border-transparent after:border-t-neutral-900",
  "top-left":
    "after:absolute after:top-0 after:left-4 after:-translate-y-full after:border-8 after:border-transparent after:border-b-neutral-900",
  "top-right":
    "after:absolute after:top-0 after:right-4 after:-translate-y-full after:border-8 after:border-transparent after:border-b-neutral-900",
};

export default function CharacterOverlay({
  caption,
  showCaption = true,
  position = "bottom-right",
  children,
  className = "",
}) {
  const posClasses = POSITION_CLASSES[position] || POSITION_CLASSES["bottom-right"];
  const tailClasses = TAIL_CLASSES[position] || TAIL_CLASSES["bottom-right"];

  return (
    <div className={`relative inline-block ${className}`}>
      {/* The 3D character (or any child content) */}
      {children}

      {/* Caption bubble — conditionally rendered */}
      {showCaption && caption && (
        <div
          className={`
            absolute z-20 ${posClasses}
            max-w-[220px] px-4 py-2
            bg-neutral-900 text-white text-sm rounded-lg
            shadow-lg
            transition-opacity duration-300
            ${tailClasses}
          `}
        >
          {caption}
        </div>
      )}
    </div>
  );
}
