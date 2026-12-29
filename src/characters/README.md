# PERoot Character System

## Video format and duration
- Target duration: 30–60 seconds per video; default editorial target is 45 seconds.
- Vertical format: 1080×1920, 30 FPS (9:16).
- No TTS narration in this new format; use scene-matched sound effects and handwritten captions.
- Do not render until the user explicitly approves the finished storyboard and implementation.

## Canonical identity
- Messy black hair; same head silhouette and facial proportions in every scene.
- Navy hoodie over a black shirt.
- Dark jeans, black sneakers, black wristwatch.
- Muted warm skin tones, dark outlines, restrained soft shading.
- Vertical full-body proportions are fixed.

## Source of truth
- `src/characters/PerootCharacter.tsx` is the reusable vector rig and single source for all supported poses and expressions.
- `public/characters/peroot-master-sheet.svg` is the visual identity/design reference.
- Do not create a new character illustration for each scene or pose.

## Supported pose states
`standing`, `sitting`, `walking`, `leaning`, `waving`.

## Supported facial expressions
`neutral`, `happy`, `sad`, `tired`, `thinking`, `surprised`.

## Animation contract
- Use the same component and geometry for every pose.
- Only transforms and facial-feature paths may change.
- The `frame` prop drives subtle idle motion; it must not alter identity or clothing.
- Future rig refinements should preserve the public prop API and character palette.

## Rendering
This change only adds character assets and source code. It does not invoke Remotion rendering or alter the render workflow.
